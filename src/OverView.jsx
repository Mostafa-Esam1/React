import { FaCaretRight } from "react-icons/fa6";
import jar from "./assets/ph_tip-jar-light.svg";

let font = "text-[12px]";
let text = "text-[16px] font-bold";

export default function OverView() {
  return (
    <div className="w-full h-full px-4 md:px-10 py-9 flex flex-col gap-8 ">
      <h1 className="font-bold text-[32px]">Overview</h1>
      <div className="grid w-full grid-cols-1 md:grid-cols-3  md:gap-6">
        <div className="bg-dark text-white p-6 rounded-2xl ">
          <p className="text-[14px] ">Current Balance</p>
          <p className="text-[32px] font-bold ">$4,836.00</p>
        </div>
        <div className="bg-white text-dark p-6 rounded-2xl ">
          <p className="text-[14px] text-[#696868]">Income</p>
          <p className="text-[32px]  font-bold">$3,814.25</p>
        </div>
        <div className="bg-white text-dark p-6 rounded-2xl ">
          <p className="text-[14px] text-[#696868]">Expenses</p>
          <p className="text-[32px] font-bold ">$1,700.50</p>
        </div>
      </div>
      <div className="w-full ">
        <div className=" w-full lg:w-152 bg-white p-8 flex flex-col gap-5 rounded-2xl">
          <div className="flex w-full justify-between">
            <p>Pots</p>
            <p className="flex items-center gap-[4.5px]">
              See Details
              <FaCaretRight />
            </p>
          </div>
          <div className=" flex items-center gap-5">
            <div className="bg-[#F8F4F0]  flex items-center w-61.75 px-4  py-5 gap-4 rounded-2xl">
              <img src={jar} />

              <div className="flex flex-col gap-2.75 ">
                <p className="text-[14px]">Total Saved</p>
                <p className=" text-dark text-[32px] font-bold">$850</p>
              </div>
            </div>
            <div className="w-56.75">
              <div className="grid grid-cols-2 gap-4 w-full">
                <div className="flex flex-col gap-1 ">
                  <p className={font}>Savings</p>
                  <p className={text}>$159</p>
                </div>
                <div>
                  <p className={font}>Gift</p>
                  <p className={text}>$40</p>
                </div>
                <div>
                  <p className={font}>Concert Ticket</p>
                  <p className={text}>$110</p>
                </div>
                <div>
                  <p className={font}>New Laptop</p>
                  <p className={text}>$10</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div></div>
      </div>
    </div>
  );
}
