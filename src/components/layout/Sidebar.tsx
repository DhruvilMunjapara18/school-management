import React from "react";
import { Images } from "../../assets/index";
import { NavLink, useLocation } from "react-router-dom";
import { Link } from "react-router-dom";

interface SidebarProps {
  sidebarOpen: boolean;
}
const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen }) => {
  const location = useLocation();
  return (
    <>
      <div className="flex flex-row sticky left-0  z-99">
        <div
          className={`${
            sidebarOpen ? "w-[264px]" : "max-w-[90px] "
          } border border-gray-300 h-screen flex flex-col justify-between`}
        >
          <div className="inner-wrapper-top ">
            {/* header */}
            <div className="my-[15px] mx-[20px] w-[224px] ">
              <div className="flex gap-3">
                <Link to="/dashboard">
                  <img
                    src={Images.sidebar_logo}
                    alt="sidebar_logo"
                    height={34}
                    width={34}
                  />
                </Link>
                {sidebarOpen && (
                  <h1 className="md:text-[22px] text-xl text-center font-[600]">
                    Bytes Technolab
                  </h1>
                )}
              </div>
            </div>

            {/* Menu */}
            <div className="flex flex-col ">
              <nav className=" mt-5.5 mx-[18px]  ">
                <div className="flex flex-col ">
                  <ul className="  flex flex-col gap-2 justify-between  ">
                    <li>
                      {" "}
                      <NavLink
                        to="/dashboard"
                        className={({ isActive }) =>
                          ` flex flex-row gap-2 text-[14px] py-[10px] rounded-md items-center  ${
                            sidebarOpen ? "px-3" : "px-4"
                          } ${
                            isActive
                              ? "bg-[#5C59E8] text-white"
                              : "bg-[#F9F9FC] text-[#667085] "
                          }`
                        }
                      >
                        <img
                          src={
                            location.pathname.startsWith("/dashboard")
                              ? Images.dashboard_white
                              : Images.dashboard_gray
                          }
                          alt="dashboard_logo"
                          height={18}
                          width={18}
                        />
                        <img
                          src={Images.dashboard_white}
                          alt="dashboard_logo_hover"
                          height={18}
                          width={18}
                          className={`hidden group-hover:inline ${
                            location.pathname.startsWith("/dashboard")
                              ? "hidden"
                              : ""
                          }`}
                        />
                        {sidebarOpen && "Dashboard"}
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="/classlist"
                        className={({ isActive }) =>
                          `flex items-center justify-between text-[14px] py-[10px] pr-2 rounded-md ${
                            sidebarOpen ? "px-3" : "px-4"
                          } ${
                            isActive
                              ? "bg-[#5C59E8] text-white"
                              : "bg-[#F9f9FC] text-[#667085] "
                          }`
                        }
                      >
                        <div className="flex gap-2 items-center">
                          <img
                            src={
                              location.pathname.startsWith("/classlist")
                                ? Images.class_white
                                : Images.class_gray
                            }
                            alt="order_logo"
                            height={18}
                            width={18}
                          />
                          {sidebarOpen && "Class"}
                        </div>
                      </NavLink>
                    </li>

                    <li>
                      <NavLink
                        to="/subjectlist"
                        className={({ isActive }) =>
                          `flex flex-row items-center justify-between pr-2 rounded-md text-[14px] py-[10px] ${
                            sidebarOpen ? "px-3" : "px-4"
                          } ${
                            isActive
                              ? "bg-[#5C59E8] text-white"
                              : "bg-[#F9f9FC] text-[#667085]"
                          }`
                        }
                      >
                        <div className="flex items-center gap-2">
                          <img
                            src={
                              location.pathname.startsWith("/subjectlist")
                                ? Images.subject_white
                                : Images.subject_gray
                            }
                            alt="product_logo"
                            className="w-[18px] h-[18px]"
                          />
                          {sidebarOpen && "Subject"}
                        </div>
                      </NavLink>
                    </li>

                    {/* customer */}
                    <li>
                      <NavLink
                        to="/user-details"
                        className={({ isActive }) =>
                          `flex items-center gap-2 text-[14px] py-[10px] rounded-md ${
                            sidebarOpen ? "px-3" : "px-4"
                          } ${
                            isActive
                              ? "bg-[#5C59E8] text-white"
                              : "bg-[#F9f9FC] text-[#667085] "
                          }`
                        }
                      >
                        <img
                          src={
                            location.pathname.startsWith("/user-details")
                              ? Images.users_white
                              : Images.user_black
                          }
                          alt="customer_logo"
                          height={18}
                          width={18}
                        />
                        {sidebarOpen && "Users"}
                      </NavLink>
                    </li>

                    <li>
                      <NavLink
                        to="/teacherlist"
                        className={({ isActive }) =>
                          `flex items-center gap-2 text-[14px] py-[10px] rounded-md ${
                            sidebarOpen ? "px-3" : "px-4"
                          } ${
                            isActive
                              ? "bg-[#5C59E8] text-white"
                              : "bg-[#F9f9FC] text-[#667085]"
                          }`
                        }
                      >
                        <img
                          src={
                            location.pathname.startsWith("/teacherlist")
                              ? Images.teacher_white
                              : Images.teacher_black
                          }
                          alt="teacher_logo"
                          height={18}
                          width={18}
                        />
                        {sidebarOpen && " Teacher"}
                      </NavLink>
                    </li>

                    <li>
                      <NavLink
                        to="/studentlist"
                        className={({ isActive }) =>
                          `flex items-center gap-2 text-[14px] py-[10px] rounded-md ${
                            sidebarOpen ? "px-3" : "px-4"
                          } ${
                            isActive
                              ? "bg-[#5C59E8] text-white"
                              : "bg-[#F9f9FC] text-[#667085] "
                          }`
                        }
                      >
                        <img
                          src={
                            location.pathname.startsWith("/studentlist")
                              ? Images.student_white
                              : Images.student_black
                          }
                          alt="analytics_logo"
                          height={18}
                          width={18}
                        />
                        {sidebarOpen && "Students"}
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="/classteacherlist"
                        className={({ isActive }) =>
                          `flex items-center gap-2 text-[14px] py-[10px] rounded-md ${
                            sidebarOpen ? "px-3" : "px-4"
                          } ${
                            isActive
                              ? "bg-[#5C59E8] text-white"
                              : "bg-[#F9f9FC] text-[#667085] "
                          }`
                        }
                      >
                        <img
                          src={
                            location.pathname.startsWith("/classteacherlist")
                              ? Images.classteacher_white
                              : Images.classteacher_gray
                          }
                          alt="analytics_logo"
                          height={18}
                          width={18}
                        />
                        {sidebarOpen && "Class-Teacher"}
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="/classsubjectlist"
                        className={({ isActive }) =>
                          `flex items-center gap-2 text-[14px] py-[10px] rounded-md ${
                            sidebarOpen ? "px-3" : "px-4"
                          } ${
                            isActive
                              ? "bg-[#5C59E8] text-white"
                              : "bg-[#F9f9FC] text-[#667085] "
                          }`
                        }
                      >
                        <img
                          src={
                            location.pathname.startsWith("/classsubjectlist")
                              ? Images.subject_white
                              : Images.subject_gray
                          }
                          alt="analytics_logo"
                          height={18}
                          width={18}
                        />
                        {sidebarOpen && "Class-Subject"}
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="/teachersubjectlist"
                        className={({ isActive }) =>
                          `flex items-center gap-2 text-[14px] py-[10px] rounded-md ${
                            sidebarOpen ? "px-3" : "px-4"
                          } ${
                            isActive
                              ? "bg-[#5C59E8] text-white"
                              : "bg-[#F9f9FC] text-[#667085] "
                          }`
                        }
                      >
                        <img
                          src={
                            location.pathname.startsWith("/teachersubjectlist")
                              ? Images.subject_white
                              : Images.subject_gray
                          }
                          alt="analytics_logo"
                          height={18}
                          width={18}
                        />
                        {sidebarOpen && "Teacher-Subject"}
                      </NavLink>
                    </li>

                     <li>
                      <NavLink
                        to="/eventlist"
                        className={({ isActive }) =>
                          `flex items-center gap-2 text-[14px] py-[10px] rounded-md ${
                            sidebarOpen ? "px-3" : "px-4"
                          } ${
                            isActive
                              ? "bg-[#5C59E8] text-white"
                              : "bg-[#F9f9FC] text-[#667085] "
                          }`
                        }
                      >
                        <img
                          src={
                            location.pathname.startsWith("/eventlist")
                              ? Images.event_white
                              : Images.event_gray
                          }
                          alt="analytics_logo"
                          height={18}
                          width={18}
                        />
                        {sidebarOpen && "Event"}
                      </NavLink>
                    </li>
                  </ul>
                </div>
              </nav>
            </div>
          </div>
          <div className="flex flex-col  mt-6 mx-[18px] mb-6">
            <ul className="flex flex-col gap-2 justify-between">
              <NavLink
                to="/supports"
                className={({ isActive }) =>
                  `flex items-center gap-2 text-[14px] py-[10px] rounded-md ${
                    sidebarOpen ? "px-3" : "px-4"
                  } ${
                    isActive
                      ? "bg-[#5C59E8] text-white"
                      : "bg-[#F9f9FC] text-[#667085] hover:bg-[#5C59E8] hover:text-white"
                  }`
                }
              >
                <img
                  src={Images.support}
                  alt="support_logo"
                  height={18}
                  width={18}
                />
                {sidebarOpen && "Supports"}
              </NavLink>

              <NavLink
                to="/settings"
                className={({ isActive }) =>
                  `flex items-center gap-2 text-[14px] py-[10px] rounded-md ${
                    sidebarOpen ? "px-3" : "px-4"
                  } ${
                    isActive
                      ? "bg-[#5C59E8] text-white"
                      : "bg-[#F9f9FC] text-[#667085] hover:bg-[#5C59E8] hover:text-white"
                  }`
                }
              >
                <img
                  src={Images.analytics_logo}
                  alt="settings_logo"
                  height={18}
                  width={18}
                />
                {sidebarOpen && "Settings"}
              </NavLink>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
