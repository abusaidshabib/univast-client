import { Link } from "react-router-dom";
import { useGetProgramsQuery } from "../../../features/programs/programApi";
import { useGetDepartmentsQuery } from "../../../features/department/department";
import UseTitle from "../../../Hooks/UseTItle/UseTitle";
import {
  filterProgramsByKind,
  programKindTitle,
} from "../../../utils/programs";
import FilledButton from "../../../Components/Buttons/FilledButton";

/* eslint-disable react/prop-types */
const ProgramsCatalog = ({ kind = "all" }) => {
  UseTitle(programKindTitle[kind] || "Academics");
  const { data } = useGetProgramsQuery();
  const { data: departments } = useGetDepartmentsQuery();
  const programs = filterProgramsByKind(data?.data, kind);
  const departmentName = (code) =>
    departments?.data?.find((item) => item.departmentCode === code)
      ?.departmentName || code;

  return (
    <div className="p-20 font-sans text-primary-gray min-h-[calc(100vh-80px)]">
      <p className="text-6xl font-extrabold leading-relaxed pb-4">
        {programKindTitle[kind] || "Academics"}
      </p>
      <p className="text-lg font-serif pb-10">
        Explore UNIVAST programs, then apply online or review tuition.
      </p>
      <div className="flex flex-wrap gap-3 pb-10">
        {[
          ["all", "/academics", "All"],
          ["bachelor", "/bachelor", "Bachelor"],
          ["master", "/master", "Master"],
          ["mba", "/mba", "MBA"],
          ["phd", "/phd", "PhD"],
        ].map(([key, href, label]) => (
          <Link
            key={key}
            to={href}
            className={`px-5 py-2 border-2 ${
              kind === key
                ? "bg-secondary-blue text-primary-white border-secondary-blue"
                : "border-secondary-blue text-secondary-blue"
            }`}
          >
            {label}
          </Link>
        ))}
      </div>
      {programs.length ? (
        <div className="grid gap-6">
          {programs.map((program) => (
            <Link
              key={program._id}
              to={`/programs/${program.programCode}`}
              className="border border-gray-200 p-6 hover:border-secondary-blue"
            >
              <p className="text-2xl font-semibold">{program.programName}</p>
              <p className="text-gray-500 pt-2">
                {program.programType || "Program"} · {program.programLevel || "—"} ·{" "}
                {program.programDuration || "Duration TBA"} ·{" "}
                {departmentName(program.departmentCode)}
              </p>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 pb-10">
          No {programKindTitle[kind]?.toLowerCase() || "programs"} are published
          yet. Browse all programs or apply and we will match you to an offering.
        </p>
      )}
      <div className="pt-10 flex gap-6">
        <FilledButton link="/admission/online/general" text="Apply Online" />
        <FilledButton link="/tuition-fees" text="Tuition Fees" />
      </div>
    </div>
  );
};

export default ProgramsCatalog;
