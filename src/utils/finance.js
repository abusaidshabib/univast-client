export const formatMoney = (value) =>
  Number(value || 0).toLocaleString("en-BD");

export const formatDate = (value) => {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export const invoiceBalance = (invoice) =>
  Math.max((invoice?.amountDue || 0) - (invoice?.amountPaid || 0), 0);

export const groupFeesByProgram = (fees = []) => {
  const groups = new Map();
  fees.forEach((fee) => {
    const key = fee.programCode || fee.programName;
    if (!groups.has(key)) {
      groups.set(key, {
        programCode: fee.programCode,
        programName: fee.programName,
        creditHours: fee.creditHours,
        totalSemesters: fee.totalSemesters,
        rows: [],
      });
    }
    groups.get(key).rows.push(fee);
  });
  return [...groups.values()];
};
