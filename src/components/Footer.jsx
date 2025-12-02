import { Link } from "react-router-dom";

import Mailcontact from "../assets/icons/mail-contact.svg";
import Telcontact from "../assets/icons/tel-contact.svg";
import Locationcontact from "../assets/icons/location-contact.svg";

export default function Footer() {
  return (
    <footer className="border-t border-t-[#262626]">
      <div className="container">
        <div className="">
          <div className="flex items-center justify-between pb-[50px] p-[50px_0] border-b border-b-[#262626]">
            <Link to="/" className="flex items-center gap-2">
              {/* <div className="h-[50px] w-[50px] bg-[#9EFF00] rounded-lg"></div> */}
              <span className="text-[35px] font-bold text-white">Logo</span>
            </Link>

            <nav>
              {[
                {
                  text: "Home",
                  path: "/",
                },
                {
                  text: "Services",
                  path: "/services",
                },
                {
                  text: "Work",
                  path: "/work",
                },
                {
                  text: "Process",
                  path: "/process",
                },
                {
                  text: "About",
                  path: "/about",
                },
                {
                  text: "Careers",
                  path: "/careers",
                },
              ].map((el, index) => {
                return (
                  <Link
                    to={el.path}
                    key={index}
                    className={` text-white p-[14px_28px] font-medium text-[18px] transition-all duration-300`}
                  >
                    {el.text}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="pt-[50px] flex justify-between ">
            <div className="flex items-center gap-[30px]">
              <a
                href=""
                className="flex gap-2 border-b border-b-[#262626] pb-4"
              >
                <img src={Mailcontact} alt="" className="" />
                <span className="text-[18px] text-white font-normal">
                  xusanyarashov1@gmail.com
                </span>
              </a>
              <a
                href=""
                className="flex gap-2 border-b border-b-[#262626] pb-4"
              >
                <img src={Telcontact} alt="" className="" />
                <span className="text-[18px] text-white font-normal">
                  +998 93 164 03 49
                </span>
              </a>
              <a
                href=""
                className="flex gap-2 border-b border-b-[#262626] pb-4"
              >
                <img src={Locationcontact} alt="" className="" />
                <span className="text-[18px] text-white font-normal">
                  Uzbekistan Tashkent Sergeli
                </span>
              </a>
            </div>

            <span className="text-[18px] text-[#98989A]">
              © 2025 Xusan Yarashov
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
