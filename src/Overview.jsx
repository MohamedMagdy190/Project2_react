import { FaCaretRight } from 'react-icons/fa';
import jar from './assets/ph_tip-jar-light.svg';
export default function OverView() {
  return (
    <div className="w-full h-full overflow-auto py-8  px-4 lg:px-10 flex flex-col gap-9">
      <h1 className="font-bold text-[32px]">Overview</h1>
      <div className="grid w-full grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-dark text-white p-6 rounded-2xl">
          <p>Current Balance</p>
          <p className="font-bold text-[32px] ">$4,836.00</p>
        </div>
        <div className="bg-white text-dark p-6 rounded-2xl">
          <p>Income</p>
          <p className="font-bold text-[32px] ">$4,836.00</p>
        </div>
        <div className="bg-white text-dark p-6 rounded-2xl">
          <p>Expenses</p>
          <p className="font-bold text-[32px] ">$1,700.50</p>
        </div>
      </div>

      <div className="w-full ">
        <div className="flex flex-col gap-5 w-full lg:w-152 bg-white p-8 rounded-2xl">
          <div className="flex items-center justify-between w-full">
            <h1>Pots</h1>
            <div className="flex items-center gap-3">
              <p>See detials</p>
              <FaCaretRight />
            </div>
          </div>
          <div className="flex items-center gap-5">
            <div className="bg-creamy p-10 w-[247px]">
              <img src={jar} />
            </div>
            <div className="grid grid-cols-2 gap-4 w-full">
              <div>
                <p>Savings</p>
                <p>$195</p>
              </div>
              <div>
                <p>Savings</p>
                <p>$195</p>
              </div>
              <div>
                <p>Savings</p>
                <p>$195</p>
              </div>
              <div>
                <p>Savings</p>
                <p>$195</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
