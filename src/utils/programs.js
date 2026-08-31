export const filterProgramsByKind = (programs = [], kind) => {
  if (!kind || kind === "all") return programs;
  return programs.filter((program) => {
    const hay = `${program.programType || ""} ${program.programLevel || ""} ${program.programName || ""}`.toLowerCase();
    switch (kind) {
      case "bachelor":
        return /bachelor|undergraduate/.test(hay);
      case "master":
        return (/master|graduate/.test(hay) && !/bachelor|undergraduate/.test(hay)) || /\bmba\b/.test(hay);
      case "mba":
        return /\bmba\b/.test(hay);
      case "phd":
        return /phd|doctor/.test(hay);
      default:
        return true;
    }
  });
};

export const programKindTitle = {
  all: "Academics",
  bachelor: "Bachelor Programs",
  master: "Master Programs",
  mba: "MBA Programs",
  phd: "PhD Programs",
};
