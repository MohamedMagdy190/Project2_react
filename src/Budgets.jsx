import { FaCaretRight } from "react-icons/fa";
export default function Budgets() {
  return (
    <div className="bg-white rounded-2xl p-6 w-full">
      
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-semibold text-lg">Budgets</h2>
        <p className="flex items-center gap-2 text-gray-500 cursor-pointer text-sm">
          See Details
          <FaCaretRight />
        </p>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-start gap-8">


        <div className="relative w-44 h-44 rounded-full shrink-0
          bg-[conic-gradient(#7ECAD6_0%_50%,#2F8F83_50%_60%,#F2C9A5_60%_75%,#6B6B7A_75%_100%)]
          flex items-center justify-center"
        >
          <div className="w-32 h-32 bg-white rounded-full flex flex-col items-center justify-center">
            <p className="text-2xl font-bold text-dark">$338</p>
            <p className="text-xs text-gray-400">of $975 limit</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full lg:flex lg:flex-col">
          <BudgetItem
            color="bg-[#2F8F83]"
            title="Entertainment"
            amount="$50.00"
          />
          <BudgetItem
            color="bg-[#7ECAD6]"
            title="Bills"
            amount="$750.00"
          />
          <BudgetItem
            color="bg-[#F2C9A5]"
            title="Dining Out"
            amount="$75.00"
          />
          <BudgetItem
            color="bg-[#6B6B7A]"
            title="Personal Care"
            amount="$100.00"
          />
        </div>

      </div>
    </div>
  );
}

function BudgetItem({ color, title, amount }) {
  return (
    <div className="flex items-center gap-4">
      <span className={`w-1 h-8 rounded-full ${color}`} />
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="font-semibold text-dark">{amount}</p>
      </div>
    </div>
  );
}
