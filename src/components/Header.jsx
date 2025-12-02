import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="">
      <div className="container">
        <div className="flex items-center justify-between p-[20px_0]">
          <Link to="/" className="flex items-center gap-2">
            {/* <div className="h-[50px] w-[50px] bg-[#9EFF00] rounded-lg"></div> */}
            <span className="text-[35px] font-bold text-white">Logo</span>
          </Link>
          <nav className="flex items-center">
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
                <NavLink
                  to={el.path}
                  key={index}
                  className={({ isActive }) =>
                    `${
                      isActive ? "bg-[#262626] rounded-lg" : ""
                    } text-white p-[14px_28px] font-medium text-[18px] transition-all duration-300`
                  }
                >
                  {el.text}
                </NavLink>
              );
            })}
          </nav>

          <button className="text-[18px] font-medium p-[16px_24px] bg-[#9EFF00] rounded-lg">
            Contact Us
          </button>
        </div>
      </div>
    </header>
  );
}
