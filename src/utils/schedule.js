export const WEEK_DAYS = [
  "Saturday",
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
];

export const formatExamDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export const formatTimeRange = (startTime, endTime) => {
  if (startTime && endTime) return `${startTime} - ${endTime}`;
  return startTime || "—";
};

export const groupClassScheduleByDay = (items = []) => {
  return WEEK_DAYS.map((day) => ({
    day,
    classes: items
      .filter((item) => item.day === day)
      .sort((a, b) => String(a.startTime).localeCompare(String(b.startTime))),
  })).filter((row) => row.classes.length);
};
