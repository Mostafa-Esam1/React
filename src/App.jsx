import LeftSection from "./LeftSection";
import OverView from './OverView'

export default function App() {
  return (
    <div className="w-full h-dvh flex flex-col-reverse lg:flex-row bg-orange-50 ">
      <LeftSection/>
      <OverView/>
    </div>
  );
}
