import logo from './assets/Logo.svg';
import { GoHomeFill } from 'react-icons/go';
import { TbArrowsDownUp } from 'react-icons/tb';
import { PiTipJarFill } from "react-icons/pi";
import { PiChartDonutFill } from "react-icons/pi";
import { PiReceiptFill } from "react-icons/pi";
import { PiArrowFatLinesLeftFill } from "react-icons/pi";
export default function SideMenu() {
  let linkStyle = 'w-full flex flex-col lg:flex-row items-center py-4 gap-4 px-8 hover:bg-creamy group hover:rounded-r-xl cursor-pointer';
  let iconStyle = 'text-[#B3B3B3] group-hover:text-[#277C78] transition duration-500';
  let pStyle = 'hidden md:block font-sans font-bold text-[#B3B3B3] group-hover:text-dark transition duration-500';

  return (
    <div className="h-auto lg:h-full w-full lg:w-75 flex flex-row lg:flex-col bg-dark text-white rounded-t-3xl lg:rounded-t-none lg:rounded-r-3xl">
      <div className="w-full py-10 px-8 hidden lg:block">
        <img src={logo} />
      </div>

      <div className="w-full flex grow flex-row lg:flex-col pr-6">
        <div className={linkStyle}>
          <GoHomeFill className={iconStyle} />
          <p className={pStyle}>Overview</p>
        </div>
        <div className={linkStyle}>
          <TbArrowsDownUp className={iconStyle} />
          <p className={pStyle}>Transactions</p>
        </div>
        <div className={linkStyle}>
          <PiChartDonutFill className={iconStyle} />
          <p className={pStyle}>Budgets</p>
        </div>
        <div className={linkStyle}>
          <PiTipJarFill className={iconStyle} />
          <p className={pStyle}>Pots</p>
        </div>
        <div className={linkStyle}>
          <PiReceiptFill className={iconStyle} />
          <p className={pStyle}>Recurring Bills</p>
        </div>
      </div>

      <div className="w-full px-8 hidden lg:block">
        <div className="w-full flex items-center gap-4 pt-4 pb-19">
          <PiArrowFatLinesLeftFill className={iconStyle} />
          <p className={pStyle}>Minimize Menu</p>
        </div>
      </div>
    </div>
  );
}
