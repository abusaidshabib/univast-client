import { useContext, useMemo, useState } from "react";
import { toast } from "react-hot-toast";
import { AuthContext } from "../../../../../Context/UserContext";
import {
  useGetInvoicesQuery,
  usePostPaymentMutation,
} from "../../../../../features/finance/financeApi";
import { formatMoney, invoiceBalance } from "../../../../../utils/finance";

const SPaymentForm = ({ onPaid }) => {
  const { user } = useContext(AuthContext);
  const { data } = useGetInvoicesQuery(
    { studentEmail: user?.email },
    { skip: !user?.email }
  );
  const invoices = data?.data || [];
  const [invoiceId, setInvoiceId] = useState("");
  const [installment, setInstallment] = useState("Full");
  const [method, setMethod] = useState("Bank");
  const [postPayment, { isLoading }] = usePostPaymentMutation();

  const selectedInvoice = useMemo(
    () => invoices.find((item) => item._id === invoiceId) || invoices[0],
    [invoices, invoiceId]
  );
  const remaining = invoiceBalance(selectedInvoice);
  const suggestedAmount =
    installment === "Half" ? Math.round(remaining / 2) : remaining;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!user?.email || !selectedInvoice) {
      toast.error("No invoice found for this student");
      return;
    }
    const amount = Number(event.target.amount.value);
    if (!amount) {
      toast.error("Enter an amount");
      return;
    }
    try {
      const result = await postPayment({
        studentEmail: user.email,
        invoiceId: selectedInvoice._id,
        amount,
        method,
        installment,
        purpose: selectedInvoice.purpose,
      }).unwrap();
      toast.success("Payment recorded");
      onPaid?.(result?.data?.payment || result?.payment);
      event.target.reset();
      setInstallment("Full");
      setMethod("Bank");
    } catch (error) {
      toast.error(error?.data?.message || "Could not record payment");
    }
  };

  return (
    <div className="bg-white rounded-lg p-10">
      <p className="text-4xl font-semibold">Student Payment slip</p>
      {selectedInvoice && (
        <p className="text-gray-500 pt-3">
          Due for {selectedInvoice.semester}: {formatMoney(remaining)} of{" "}
          {formatMoney(selectedInvoice.amountDue)}
        </p>
      )}

      <form onSubmit={handleSubmit} className="py-10 grid grid-cols-2 gap-10">
        <div className="flex items-center justify-between">
          <label className="text-xl font-semibold">Invoice:</label>
          <select
            className="p-3 w-1/2 bg-transparent border-b-2 border-secondary-blue outline-none"
            value={selectedInvoice?._id || ""}
            onChange={(event) => setInvoiceId(event.target.value)}
          >
            {invoices.length ? (
              invoices.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.semester} — {item.type} ({item.status})
                </option>
              ))
            ) : (
              <option value="">No invoice yet</option>
            )}
          </select>
        </div>
        <div className="flex items-center justify-between">
          <label className="text-xl font-semibold">Payment Type:</label>
          <select
            className="p-3 w-1/2 bg-transparent border-b-2 border-secondary-blue outline-none"
            value={selectedInvoice?.type || "Tuition"}
            disabled
          >
            <option value="Tuition">Tuition Fees</option>
            <option value="Lab">Lab Fees</option>
            <option value="Mid">Mid Term</option>
            <option value="Final">Final</option>
          </select>
        </div>
        <div className="flex items-center justify-between">
          <label className="text-xl font-semibold">Purpose of Payment:</label>
          <input
            readOnly
            value={selectedInvoice?.purpose || "Semester tuition"}
            className="p-3 w-1/2 bg-transparent border-b-2 border-secondary-blue outline-none"
          />
        </div>
        <div className="flex items-center justify-between">
          <label className="text-xl font-semibold">Full or Half Payment:</label>
          <select
            className="p-3 w-1/2 bg-transparent border-b-2 border-secondary-blue outline-none"
            value={installment}
            onChange={(event) => setInstallment(event.target.value)}
          >
            <option value="Full">Full Payment</option>
            <option value="Half">Half Payment</option>
          </select>
        </div>
        <div className="flex items-center justify-between">
          <label className="text-xl font-semibold">Amount:</label>
          <input
            name="amount"
            type="number"
            min="1"
            key={`${selectedInvoice?._id || "none"}-${installment}-${remaining}`}
            defaultValue={suggestedAmount || ""}
            className="p-3 w-1/2 bg-transparent border-b-2 border-secondary-blue outline-none"
          />
        </div>
        <div className="flex items-center justify-between">
          <label className="text-xl font-semibold">Payment Method:</label>
          <select
            className="p-3 w-1/2 bg-transparent border-b-2 border-secondary-blue outline-none"
            value={method}
            onChange={(event) => setMethod(event.target.value)}
          >
            <option value="Bank">Bank</option>
            <option value="Cash">Cash</option>
            <option value="bKash">bKash</option>
            <option value="Nagad">Nagad</option>
          </select>
        </div>
        <div className="col-span-2">
          <button
            type="submit"
            disabled={isLoading || remaining <= 0}
            className="px-6 py-2 text-white bg-secondary-blue rounded-md disabled:opacity-60"
          >
            {remaining <= 0 ? "Invoice paid" : isLoading ? "Saving..." : "Record Payment"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SPaymentForm;
