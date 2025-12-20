import { FaCaretRight } from "react-icons/fa";

export default function RecurringBills() {
  return (
    <div className="bg-white rounded-2xl p-6 w-full">
      

      <div className="flex items-center justify-between mb-6">
        <h2 className="font-semibold text-lg">Recurring Bills</h2>
        <p className="flex items-center gap-2 text-gray-400 cursor-pointer text-sm">
          See Details
          <FaCaretRight />
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <BillItem
          title="Paid Bills"
          amount="$190.00"
          color="bg-[#2F8F83]"
        />
        <BillItem
          title="Total Upcoming"
          amount="$194.98"
          color="bg-[#F2C9A5]"
        />
        <BillItem
          title="Due Soon"
          amount="$59.98"
          color="bg-[#7ECAD6]"
        />
      </div>
    </div>
  );
}

function BillItem({ title, amount, color }) {
  return (
    <div className="flex items-center justify-between bg-creamy rounded-xl p-5">
      
      <div className="flex items-center gap-4">
        <span className={`w-1.5 h-10 rounded-full ${color}`} />
        <p className="text-gray-600">{title}</p>
      </div>

      <p className="font-semibold text-dark">{amount}</p>
    </div>
  );
}
