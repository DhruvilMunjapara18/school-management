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
      <div
        className={`flex flex-col justify-between sticky left-0 top-0 z-99 h-[100svh] gap-2 overflow-y-auto py-4 px-2 ${
          sidebarOpen ? "w-[264px]" : "w-20"
        }`}
      >
        <div className="flex flex-col justify-center items-start">
          {/* header */}
          <div className="flex gap-1 justify-center items-center">
            <Link to="/dashboard">
              <img
                src={Images.sidebar_logo}
                alt="sidebar_logo"
                className="w-5 h-5"
              />
            </Link>
            {sidebarOpen && (
              <h1 className="md:text-[22px] text-nowrap text-xl font-[600]">
                Bytes Technolab
              </h1>
            )}
          </div>

          {/* Menu */}
          <div className="flex flex-col w-full ">
            <nav className=" mt-5.5">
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
                    to="/class-list"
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
                          location.pathname.startsWith("/class-list")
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
                    to="/subject-list"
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
                          location.pathname.startsWith("/subject-list")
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
                    to="/teacher-list"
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
                        location.pathname.startsWith("/teacher-list")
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
                    to="/student-list"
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
                        location.pathname.startsWith("/student-list")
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
                    to="/class-teacher-list"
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
                        location.pathname.startsWith("/class-teacher-list")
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
                    to="/class-subject-list"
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
                        location.pathname.startsWith("/class-subject-list")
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
                    to="/teacher-subject-list"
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
                        location.pathname.startsWith("/teacher-subject-list")
                          ? Images.teacher_subject_white
                          : Images.teacher_subject_gray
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
                    to="/event-list"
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
                        location.pathname.startsWith("/event-list")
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

                <li>
                  <NavLink
                    to="/enrollment-list"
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
                        location.pathname.startsWith("/enrollment-list")
                          ? Images.enrollment_white
                          : Images.enrollment_gray
                      }
                      alt="analytics_logo"
                      height={18}
                      width={18}
                    />
                    {sidebarOpen && "Enrollment"}
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/fee-structure-list"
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
                        location.pathname.startsWith("/fee-structure-list")
                          ? Images.enrollment_white
                          : Images.enrollment_gray
                      }
                      alt="analytics_logo"
                      height={18}
                      width={18}
                    />
                    {sidebarOpen && "Fee-Structure"}
                  </NavLink>
                </li>
              </ul>
            </nav>
          </div>
        </div>
        <div className="flex flex-col justify-center items-start">
          <ul className="flex flex-col gap-2 justify-between w-full">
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
    </>
  );
};

export default Sidebar;
