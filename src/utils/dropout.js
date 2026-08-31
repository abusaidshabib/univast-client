const average = (values) => {
  const numbers = values.filter((value) => Number.isFinite(value));
  if (!numbers.length) return 0;
  return numbers.reduce((sum, value) => sum + value, 0) / numbers.length;
};

// dataset.csv uses 0–20 unit grades; UNIVAST stores 4.0 GPA (or 0–100 marks).
const toDatasetGrade = (grade) => {
  if (!Number.isFinite(grade) || grade <= 0) return 0;
  if (grade <= 4.3) return grade * 5;
  if (grade <= 20) return grade;
  return Math.min(grade / 5, 20);
};

const ageAtEnrollment = (student) => {
  const birth = student?.personal?.birth_date
    ? new Date(student.personal.birth_date)
    : null;
  const enrolled = student?.admission_date
    ? new Date(student.admission_date)
    : new Date();
  if (!birth || Number.isNaN(birth.getTime())) return 20;
  let age = enrolled.getFullYear() - birth.getFullYear();
  const monthDiff = enrolled.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && enrolled.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age > 10 && age < 80 ? age : 20;
};

const codesForSemester = (student, index) => {
  const row = student?.courses_taught?.[index];
  const fromArray = row?.courseCode || [];
  const fromDocs = (row?.courses || []).map((course) => course.courseCode).filter(Boolean);
  return [...new Set([...fromArray, ...fromDocs])];
};

const gradesForCodes = (student, codes) => {
  const set = new Set(codes);
  return (student?.results || [])
    .filter((result) => set.has(result.courseCode))
    .map((result) => Number(result.grade))
    .filter((grade) => Number.isFinite(grade));
};

const gradesByCourseSemester = (student, semesterNumber) =>
  (student?.results || [])
    .filter((result) => Number(result.course?.semester) === semesterNumber)
    .map((result) => Number(result.grade))
    .filter((grade) => Number.isFinite(grade));

export const buildDropoutFeatures = (student, invoice) => {
  const firstCodes = codesForSemester(student, 0);
  const secondCodes = codesForSemester(student, 1);
  const firstGrades =
    gradesByCourseSemester(student, 1).length
      ? gradesByCourseSemester(student, 1)
      : gradesForCodes(student, firstCodes);
  const secondGrades =
    gradesByCourseSemester(student, 2).length
      ? gradesByCourseSemester(student, 2)
      : gradesForCodes(student, secondCodes.length ? secondCodes : firstCodes);
  const firstEnrolled = firstCodes.length || firstGrades.length;
  const secondEnrolled = secondCodes.length || secondGrades.length;
  const firstDatasetGrades = firstGrades.map(toDatasetGrade);
  const secondDatasetGrades = secondGrades.map(toDatasetGrade);
  const firstApproved = firstDatasetGrades.filter((grade) => grade >= 10).length;
  const secondApproved = secondDatasetGrades.filter((grade) => grade >= 10).length;
  const tuitionCurrent = invoice?.status === "paid" ? 1 : invoice ? 0 : 1;
  const shift = String(student?.general?.education_shift || "").toLowerCase();

  return {
    marital:
      student?.personal?.marital === "Married"
        ? 1
        : student?.personal?.marital === "Divorced"
        ? 2
        : 0,
    application_mode: 1,
    application_order: 1,
    courses_taught: student?.courses_taught?.length || 0,
    education_shift: /day/.test(shift) ? 1 : 0,
    education: 1,
    nationality: /bangladeshi/i.test(student?.personal?.nationality || "") ? 1 : 0,
    mothers_qualification: 1,
    fathers_qualification: 1,
    mother_occupation: 1,
    father_occupation: 1,
    displaced: 0,
    educational_special_needs: student?.others?.is_physical_disorder ? 1 : 0,
    debtor: invoice && invoice.status !== "paid" ? 1 : 0,
    tuition_fees_up_to_date: tuitionCurrent,
    gender: /male/i.test(student?.personal?.gender || "") &&
      !/female/i.test(student?.personal?.gender || "")
      ? 1
      : 0,
    scholarship_holder: student?.others?.is_parents_freedom_fighter ? 1 : 0,
    age_at_enrollment: ageAtEnrollment(student),
    international: /bangladeshi/i.test(student?.personal?.nationality || "") ? 0 : 1,
    curricular_units_1st_sem_credited: 0,
    curricular_units_1st_sem_enrolled: firstEnrolled,
    curricular_units_1st_sem_evaluations: firstGrades.length || firstEnrolled,
    curricular_units_1st_sem_approved: firstApproved,
    curricular_units_1st_sem_grade: average(firstDatasetGrades),
    curricular_units_1st_sem_without_evaluations: Math.max(
      firstEnrolled - firstGrades.length,
      0
    ),
    curricular_units_2nd_sem_credited: 0,
    curricular_units_2nd_sem_enrolled: secondEnrolled,
    curricular_units_2nd_sem_evaluations: secondGrades.length || secondEnrolled,
    curricular_units_2nd_sem_approved: secondApproved,
    curricular_units_2nd_sem_grade: average(secondDatasetGrades),
    curricular_units_2nd_sem_without_evaluations: Math.max(
      secondEnrolled - secondGrades.length,
      0
    ),
    unemployment_rate: 10.8,
    inflation_rate: 1.4,
    gdp: 1.74,
  };
};

const gpaLabel = (datasetGrade) => (datasetGrade / 5).toFixed(1);

const passRate = (approved, enrolled) =>
  enrolled > 0 ? approved / enrolled : 0;

export const explainDropout = (features, prediction) => {
  if (!features) return { summary: "", reasons: [] };

  const raising = [];
  const lowering = [];
  const g1 = Number(features.curricular_units_1st_sem_grade) || 0;
  const g2 = Number(features.curricular_units_2nd_sem_grade) || 0;
  const e1 = Number(features.curricular_units_1st_sem_enrolled) || 0;
  const e2 = Number(features.curricular_units_2nd_sem_enrolled) || 0;
  const a1 = Number(features.curricular_units_1st_sem_approved) || 0;
  const a2 = Number(features.curricular_units_2nd_sem_approved) || 0;
  const missing =
    (Number(features.curricular_units_1st_sem_without_evaluations) || 0) +
    (Number(features.curricular_units_2nd_sem_without_evaluations) || 0);
  const enrolled = e1 + e2;
  const approved = a1 + a2;
  const avgGrade = g1 && g2 ? (g1 + g2) / 2 : g1 || g2;

  if (features.debtor === 1 || features.tuition_fees_up_to_date === 0) {
    raising.push({
      weight: 5,
      text: "Tuition is unpaid or overdue.",
    });
  } else {
    lowering.push({
      weight: 4,
      text: "Tuition fees are up to date.",
    });
  }

  if (enrolled === 0 && avgGrade === 0) {
    raising.push({
      weight: 5,
      text: "No course results are posted, so the model treats academics as weak.",
    });
  } else if (avgGrade > 0 && avgGrade < 10) {
    raising.push({
      weight: 5,
      text: `Semester GPA is about ${gpaLabel(avgGrade)}, below the 2.0 passing line.`,
    });
  } else if (avgGrade >= 13) {
    lowering.push({
      weight: 5,
      text: `Semester GPA is about ${gpaLabel(avgGrade)}, which the model reads as strong.`,
    });
  } else if (avgGrade >= 10) {
    lowering.push({
      weight: 3,
      text: `Semester GPA is about ${gpaLabel(avgGrade)}, at or above passing.`,
    });
  }

  const rate = passRate(approved, enrolled);
  if (enrolled > 0 && rate < 0.5) {
    raising.push({
      weight: 4,
      text: `Passed ${approved} of ${enrolled} enrolled courses.`,
    });
  } else if (enrolled > 0 && rate >= 0.8) {
    lowering.push({
      weight: 4,
      text: `Passed ${approved} of ${enrolled} enrolled courses.`,
    });
  }

  if (missing >= 2) {
    raising.push({
      weight: 3,
      text: `${missing} courses have no evaluation recorded.`,
    });
  }

  if (features.scholarship_holder === 1) {
    lowering.push({
      weight: 2,
      text: "Scholarship / support flag is set.",
    });
  }

  if (features.age_at_enrollment >= 25) {
    raising.push({
      weight: 2,
      text: `Age at enrollment is ${features.age_at_enrollment}.`,
    });
  }

  raising.sort((a, b) => b.weight - a.weight);
  lowering.sort((a, b) => b.weight - a.weight);

  const risk = prediction?.dropoutProbability;
  const high =
    prediction?.label === "Dropout" || (risk != null && risk >= 0.45);
  const primary = high ? raising : lowering;
  const secondary = high ? lowering : raising;
  const reasons = [
    ...primary.slice(0, 3).map((item) => ({
      kind: high ? "raises" : "lowers",
      text: item.text,
    })),
    ...secondary.slice(0, 1).map((item) => ({
      kind: high ? "lowers" : "raises",
      text: item.text,
    })),
  ];

  const summary = reasons
    .filter((item) => item.kind === (high ? "raises" : "lowers"))
    .map((item) => item.text.replace(/\.$/, ""))
    .slice(0, 2)
    .join(" · ");

  return { summary, reasons, high };
};

export const readPrediction = (prediction, index = 0) => {
  const item = Array.isArray(prediction) ? prediction[index] : prediction;
  if (item == null) return null;
  if (typeof item === "number") {
    const labels = ["Dropout", "Enrolled", "Graduate"];
    return { code: item, label: labels[item] || "Unknown", confidence: null };
  }
  return {
    code: item.code,
    label: item.label || "Unknown",
    confidence: item.confidence,
    dropoutProbability: item.dropoutProbability,
  };
};
