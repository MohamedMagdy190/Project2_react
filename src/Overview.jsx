import { FaCaretRight } from 'react-icons/fa';
import Budgets from './Budgets';
import Transactions from './Transactions';
import RecurringBills from "./RecurringBills";
import jar from './assets/ph_tip-jar-light.svg';

export default function OverView() {
  return (
    <div className="w-full py-8 px-4 lg:px-10 flex flex-col gap-9">
      
      <h1 className="font-bold text-[32px]">Overview</h1>

      <div className="grid w-full grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-dark text-white p-6 rounded-2xl">
          <p>Current Balance</p>
          <p className="font-bold text-[32px]">$4,836.00</p>
        </div>
        <div className="bg-white text-dark p-6 rounded-2xl">
          <p>Income</p>
          <p className="font-bold text-[32px]">$3,814.25</p>
        </div>
        <div className="bg-white text-dark p-6 rounded-2xl">
          <p>Expenses</p>
          <p className="font-bold text-[32px]">$1,700.50</p>
        </div>
      </div>

  <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8 items-start">


  <div className="flex flex-col gap-8">

    <div className="bg-white p-6 md:p-8 rounded-2xl flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">Pots</h1>
        <div className="flex items-center gap-2 text-gray-500 cursor-pointer">
          <p className="text-sm">See Details</p>
          <FaCaretRight />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="bg-creamy p-8 w-full sm:w-[260px] rounded-2xl flex items-center gap-4">
          <img src={jar} alt="jar" className="w-8 h-8" />
          <div className="flex flex-col gap-3">
            <p className="text-sm text-gray-500">Total Saved</p>
            <p className="text-3xl font-bold">$850</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 w-full">
          <PotItem color="bg-emerald-600" title="Savings" amount="$159" />
          <PotItem color="bg-sky-400" title="Gift" amount="$40" />
          <PotItem color="bg-purple-500" title="Concert Ticket" amount="$110" />
          <PotItem color="bg-orange-400" title="New Laptop" amount="$10" />
        </div>
      </div>
    </div>

    <Transactions />
  </div>

  <div className="flex flex-col gap-8">
    <Budgets />
    <RecurringBills />
  </div>
</div>
    </div>
  );
}

function PotItem({ color, title, amount }) {
  return (
    <div className="flex items-center gap-3">
      <span className={`w-1 h-8 rounded-full ${color}`} />
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="font-semibold">{amount}</p>
      </div>
    </div>
  );
}
