import { TiHome } from "react-icons/ti";
import { FaArrowRightArrowLeft } from "react-icons/fa6";
import { FaArrowLeft } from "react-icons/fa";
import "./index.css";

let linStule = 'flex flex-col lg:flex-row  items-center pl-8 pt-4 pb-4 rounded-t-xl lg:rounded-t-none lg:rounded-r-xl   transition duration-500 cursor-pointer hover:bg-(--bg-cremy) group gap-4 '
let iconStyle = 'text-[30px] text-[#B3B3B3] group-hover:text-[#277C78]'
let h1Style = ' hidden md:block font-bold text-[#B3B3B3] group-hover:text-[#201F24]'

import Logo from "./assets/Logo.png";
export default function LeftSection() {
  return (
    <div className="  w-full lg:w-75 h-auto lg:h-full flex flex-col bg-dark  rounded-t-3xl lg:rounded-t-none  lg:rounded-r-3xl">
      <div className=" hidden lg:block pl-8 pt-10">
        <img src={Logo} />
      </div>
      <div className="pt-16 flex flex-row grow lg:flex-col  pr-6  gap-4">
         <div className= {linStule}>
            <TiHome className={iconStyle} />
            <h1 className={h1Style}>Overview</h1>
         </div>
         <div className={linStule}>
            <FaArrowRightArrowLeft className={iconStyle} />
            <h1 className={h1Style}>Transactions</h1>
         </div>
         <div className={linStule}>
            <TiHome className={iconStyle} />
            <h1 className={h1Style}>Budgets</h1>
         </div>
         <div className={linStule}>
            <TiHome className={iconStyle} />
            <h1 className={h1Style}>Pots</h1>
         </div>
         <div className={linStule}>
            <TiHome className={iconStyle}/>
            <h1 className={h1Style}>Recurring Bills</h1>
         </div>
      </div>

    <div className="pl-8 pb-14.5">
        <div className="hidden  lg:flex items-center gap-4 text-[#B3B3B3]">
          <FaArrowLeft />
          <h1 className="font-bold" >Minimize Menu</h1>
        </div>
    </div>

    </div>
  );
}
