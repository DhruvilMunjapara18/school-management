import React, { useState } from "react";
import { Images } from "../../assets/index";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

interface HeaderProps {
  toggleicon: () => void;
}
const Header: React.FC<HeaderProps> = ({ toggleicon }) => {
  const [openProfile, setOpenProfile] = useState<boolean>(false);
  const [openNotifications, setOpenNotifications] = useState<boolean>(false);
  const navigate = useNavigate();

  const userDetails = JSON.parse(localStorage.getItem("user") || "{}");
  console.log(userDetails.user);
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.success("Logged out successfully");
    navigate("/login");
  };
  return (
    <header className="  w-full ">
      <div className="bg-white px-6 py-4 flex justify-between sticky top-0 z-999 shadow-sm  border-gray-400 ">
        {/* Left */}
        <div className="cursor-pointer flex items-center" onClick={toggleicon}>
          <img src={Images.humburger} alt="hamburger" className="w-6 h-6" />
        </div>
        {/* Right*/}
        <div className="flex  gap-6  sticky top-0">
          {/* Notification  */}
          <div className="relative  flex justify-center cursor-pointer">
            <button onClick={() => setOpenNotifications(!openNotifications)}>
              <img
                src={Images.notifications}
                alt="notifications"
                className="w-6 h-6 cursor-pointer"
              />
              <span className="absolute -top-2 -right-2 w-[18px] h-[18px] bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center">
                3
              </span>
            </button>
            {/* notification toggle  */}
            {openNotifications && (
              <div className="absolute top-10 right-0 w-[432px] h-[608px] overflow-y-auto rounded-md border bg-white  ">
                <div className="p-4 sticky  top-0 font-semibold text-lg flex justify-between bg-white">
                  Notification
                  <img
                    src={Images.settings}
                    alt="setting_logo"
                    className="w-4 h-4 "
                  />
                </div>
                <div className="overflow-y-auto">
                  <div className="px-4  py-4 bg-[#FDF1E8] ">
                    <div className="text-xs text-gray-500 flex flex-row  items-center  gap-4 mb-1">
                      <span className="flex justify-center items-center gap-2">
                        <img src={Images.cart} alt="" className="w-4 h-4" />
                        Orders
                      </span>
                      <span className="flex justify-items-center gap-2 ">
                        <img
                          src={Images.watch}
                          alt="watch"
                          className="w-4 h-4"
                        />
                        1 min ago
                      </span>
                    </div>
                    <p className="font-medium text-[16px] text-[#333843]">
                      New Order #30854
                    </p>
                    <p className="text-[14px]  font-[400] text-[#667085]">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Phasellus finibus vestibulum hendrerit. Nulla est diam,
                      efficitur eu ullamcorper quis, ultrices nec nisl.
                    </p>
                    <div className="flex justify-end pt-2">
                      <p className="text-[#5C59E8] text-[14px] font-[700] flex items-center gap-[4px]">
                        <img
                          src={Images.mark}
                          alt="mark"
                          className="w-3 h-[10px]"
                        />
                        Mark as Read
                      </p>
                    </div>
                  </div>

                  <div className="px-4  py-4 bg-[#FDF1E8]  w-full">
                    <div className="text-xs text-gray-500 flex flex-row  items-center  gap-4 mb-1">
                      <span className="flex justify-center items-center gap-2">
                        <img src={Images.cart} alt="" className="w-4 h-4" />
                        Orders
                      </span>
                      <span className="flex justify-items-center gap-2 ">
                        <img
                          src={Images.watch}
                          alt="watch"
                          className="w-4 h-4"
                        />
                        2 hour ago
                      </span>
                    </div>
                    <p className="font-medium text-[16px] text-[#333843]">
                      {" "}
                      Order #30851 Has Been Shiped
                    </p>
                    <p className="text-[14px]  font-[400] text-[#667085]">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Phasellus finibus vestibulum hendrerit. Nulla est diam,
                      efficitur eu ullamcorper quis, ultrices nec nisl.
                    </p>
                    <div className="flex justify-end pt-2">
                      <p className="text-[#5C59E8] text-[14px] font-[700] flex items-center gap-[4px]">
                        <img
                          src={Images.mark}
                          alt="mark"
                          className="w-3 h-[10px]"
                        />
                        Mark as Read
                      </p>
                    </div>
                  </div>

                  <div className="px-4  py-4 bg-[#FDF1E8]  w-full">
                    <div className="text-xs text-gray-500 flex flex-row  items-center  gap-4 mb-1">
                      <span className="flex justify-center items-center gap-2">
                        <img src={Images.cart} alt="" className="w-4 h-4" />
                        Orders
                      </span>
                      <span className="flex justify-items-center gap-2 ">
                        <img
                          src={Images.watch}
                          alt="watch"
                          className="w-4 h-4"
                        />
                        2 hour ago
                      </span>
                    </div>
                    <p className="font-medium text-[16px] text-[#333843]">
                      {" "}
                      Order #30851 Has Been Shiped
                    </p>
                    <p className="text-[14px]  font-[400] text-[#667085]">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Phasellus finibus vestibulum hendrerit. Nulla est diam,
                      efficitur eu ullamcorper quis, ultrices nec nisl.
                    </p>
                    <div className="flex justify-end pt-2">
                      <p className="text-[#5C59E8] text-[14px] font-[700] flex items-center gap-[4px]">
                        <img
                          src={Images.mark}
                          alt="mark"
                          className="w-3 h-[10px]"
                        />
                        Mark as Read
                      </p>
                    </div>
                  </div>

                  <div className="px-4  py-4   w-full border-b">
                    <div className="text-xs text-gray-500 flex flex-row  items-center  gap-4 mb-1">
                      <span className="flex justify-center items-center gap-2">
                        <img
                          src={Images.product_logo}
                          alt=""
                          className="w-4 h-4"
                        />
                        Product
                      </span>
                      <span className="flex justify-items-center gap-2 ">
                        <img
                          src={Images.watch}
                          alt="watch"
                          className="w-4 h-4"
                        />
                        1 day ago
                      </span>
                    </div>
                    <p className="font-medium text-[16px] text-[#333843]">
                      {" "}
                      Order #30851 Has Been Shiped
                    </p>
                    <p className="text-[14px]  font-[400] text-[#667085]">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Phasellus finibus vestibulum hendrerit. Nulla est diam,
                      efficitur eu ullamcorper quis, ultrices nec nisl.
                    </p>
                  </div>
                </div>

                {/* footer */}
                <div className="flex justify-between py-4  px-4">
                  <div className="flex justify-center items-center gap-1">
                    <img
                      src={Images.mark}
                      alt="mark"
                      className="w-3 h-[10px]"
                    />
                    <a
                      href="#"
                      className="text-[14px] text-[#5C59E8] font-[700]"
                    >
                      Mark All as Read
                    </a>
                  </div>
                  <div className="flex justify-center items-center gap-1">
                    <a
                      href="#"
                      className="text-[14px] text-[#5C59E8] font-[700]"
                    >
                      See more
                    </a>
                    <img
                      src={Images.rightarrow}
                      alt="rightarrow"
                      className="w-[13px] h-[11px]"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="w-[1px] h-10 bg-[#F0F1F3]"></div>
          {/* Profile */}
          <div className="flex gap-2 cursor-pointer  justify-center">
            <div className="relative">
              <img
                src={Images.avatar}
                alt="avatar"
                className="w-[32px] h-[32px] rounded-full "
              />
              <span className=" absolute w-[12px] h-[12px] bg-green-500 rounded-full right-0 top-[19px] "></span>
            </div>

            <div className="  ">
              <p className="text-sm font-medium text-gray-800">
                {userDetails?.user?.firstName}
              </p>
              <p className="text-xs text-gray-500 flex items-center gap-1">
                {userDetails?.user?.role}
              </p>
            </div>
            <div>
              <button onClick={() => setOpenProfile(!openProfile)}>
                <img
                  src={openProfile ? Images.uparrow : Images.down_Arrow}
                  alt="down arrow"
                  className="w-4 h-4 ml-1 text-center cursor-pointer"
                />
              </button>
              {openProfile && (
                <div className="absolute top-100% px-3 right-4 w-[240px] mt-2 bg-white border-gray-200 rounded-md z-999">
                  <ul className=" py-2 text-sm text-gray-700 w">
                    <li className="px-6 py-4 hover:bg-gray-100 cursor-pointer w-full">
                      Profile
                    </li>
                    <li className="px-6 py-4 hover:bg-gray-100 cursor-pointer">
                      Setting
                    </li>

                    <Link to="/login" onClick={handleLogout}>
                      {" "}
                      <div className="flex justify-between items-center hover:bg-gray-100">
                        <li className="px-6 py-4  cursor-pointer">Sign out</li>
                        <img
                          src={Images.logout}
                          alt="logout"
                          width={24}
                          height={24}
                          className="w-4 h-4"
                        />
                      </div>
                    </Link>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
