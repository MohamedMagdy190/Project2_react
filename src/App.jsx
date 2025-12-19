import OverView from './Overview';
import SideMenu from './SideMenu';

export default function App() {
  return (
    <div className="w-full h-dvh flex flex-col-reverse bg-creamy lg:flex-row">
      <SideMenu />
      <OverView />
    </div>
  );
}
