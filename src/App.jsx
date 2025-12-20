import OverView from './Overview';
import SideMenu from './SideMenu';
import Transactions from './Transactions';
export default function App() {
  return (
    <div className="w-full h-dvh flex flex-col-reverse bg-creamy lg:flex-row">
      <SideMenu />
      <div className="flex-1 overflow-auto">
        <div className="flex flex-col gap-8 px-4 lg:px-10">
          <OverView />
          <div className="pl-0 lg:pl-10">
          </div>
        </div>
      </div>
    </div>
  );
}


