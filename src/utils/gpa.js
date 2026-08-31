export const getCourseTotal = (result) => {
  if (!result) return 0;
  return (
    (Number(result.mid?.number) || 0) +
    (Number(result.final?.number) || 0) +
    (Number(result.attendance?.number) || 0) +
    (Number(result.assessment?.number) || 0)
  );
};

export const computeSemesterGpa = (courses = [], results = []) => {
  let qualityPoints = 0;
  let credits = 0;

  courses.forEach((course) => {
    const result = results.find((item) => item.courseCode === course.courseCode);
    const grade = Number(result?.grade);
    const credit = Number(course.credit) || 0;
    if (Number.isFinite(grade) && credit > 0) {
      qualityPoints += grade * credit;
      credits += credit;
    }
  });

  if (!credits) return null;
  return qualityPoints / credits;
};

export const computeStudentAcademicSummary = (student) => {
  const results = student?.results || [];
  const semesters = student?.courses_taught || [];
  let totalCredit = 0;
  let completedCredit = 0;
  let qualityPoints = 0;

  semesters.forEach((semester) => {
    (semester.courses || []).forEach((course) => {
      const credit = Number(course.credit) || 0;
      totalCredit += credit;
      const result = results.find((item) => item.courseCode === course.courseCode);
      const grade = Number(result?.grade);
      if (Number.isFinite(grade) && credit > 0) {
        completedCredit += credit;
        qualityPoints += grade * credit;
      }
    });
  });

  return {
    totalCredit,
    completedCredit,
    cgpa: completedCredit ? qualityPoints / completedCredit : null,
    status: totalCredit > 0 && completedCredit >= totalCredit ? "Graduating" : "Active",
  };
};

export const formatGpa = (value) =>
  value === null || value === undefined || Number.isNaN(Number(value))
    ? "—"
    : Number(value).toFixed(2);
