import { useGetFeesQuery } from "../../../../features/finance/financeApi";
import { formatMoney, groupFeesByProgram } from "../../../../utils/finance";
import UseTitle from "../../../../Hooks/UseTItle/UseTitle";
import FilledButton from "../../../../Components/Buttons/FilledButton";

const TuitionFees = () => {
  UseTitle("Tuition Fees");
  const { data } = useGetFeesQuery();
  const programs = groupFeesByProgram(data?.data);

  return (
    <div className="p-20">
      <p className="text-6xl font-extrabold leading-relaxed pb-10">
        Tuition Fees
      </p>
      {programs.length ? (
        programs.map((program) => (
          <div key={program.programCode} className="pb-10">
            <p className="font-semibold text-2xl mb-3">
              {program.programName}
              {program.creditHours
                ? ` (${program.creditHours} Credit in ${program.totalSemesters || "—"} semester)`
                : ""}
            </p>
            <table className="border-collapse border border-slate-400 w-full text-lg">
              <thead>
                <tr>
                  <th className="border border-gray-400 p-2">Waiver %</th>
                  <th className="border border-gray-400 p-2">Course Fee</th>
                  <th className="border border-gray-400 p-2">Additional 10%</th>
                  <th className="border border-gray-400 p-2">Per Semester</th>
                  <th className="border border-gray-400 p-2">
                    Admission fee + 1st installment
                  </th>
                </tr>
              </thead>
              <tbody>
                {program.rows.map((row) => (
                  <tr key={row._id}>
                    <td className="border border-gray-400 p-2 text-center">
                      {row.waiverPercent}%
                    </td>
                    <td className="border border-gray-400 p-2 text-center">
                      {formatMoney(row.courseFee)}
                    </td>
                    <td className="border border-gray-400 p-2 text-center">
                      {formatMoney(row.additionalFee)}
                    </td>
                    <td className="border border-gray-400 p-2 text-center">
                      {formatMoney(row.perSemester)}
                    </td>
                    <td className="border border-gray-400 p-2 text-center">
                      {formatMoney(row.admissionInstallment)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))
      ) : (
        <p className="text-gray-500">Tuition fees will appear once published.</p>
      )}
      <div className="pt-10">
        <FilledButton link="/admission/online/general" text="Apply Online" />
      </div>
    </div>
  );
};

export default TuitionFees;
