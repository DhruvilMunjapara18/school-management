import React from 'react';
import { Images } from '../assets/index';

interface SidebarProps {
    sidebarOpen: boolean;
}
const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen }) => {
    return (
        <>
            <div className='flex flex-row h-screen '>
                <div className={`${sidebarOpen ? "w-[264px]" : "max-w-[90px] "} border border-gray-300 h-screen flex flex-col justify-between`}>
                    <div className="inner-wrapper-top">
                        {/* header */}
                        <div className='my-[15px] mx-[20px] w-[224px] '>
                            <div className='flex gap-3'>
                                <a href=""><img src={Images.sidebar_logo} alt="sidebar_logo" height={34} width={34} /></a>
                                {sidebarOpen && <h1 className='md:text-[23px] text-xl text-center'>Bytes Technolab</h1>}
                            </div>
                        </div>

                        {/* Menu */}
                        <div className='flex flex-col '>
                            <nav className=' mt-5.5 mx-[18px]  '>
                                <div className='flex flex-col '>
                                    <ul className='  flex flex-col gap-2 justify-between  '>
                                        <li className='text-[#eceff5] bg-[#2929dc] hover:bg-[#5C59E8] rounded-md hover:text-[#ffffff]'>
                                            <a href="#" className={`flex flex-row gap-2 text-[14px]  py-[10px]   ${sidebarOpen ? 'px-3' : 'px-4'} `}><img src={Images.dashboard_logo} alt="dashboard_logo" height={18} width={18} />{sidebarOpen && "Dashboard"}</a>
                                        </li>

                                        <li className='text-[#667085]  bg-[#F9f9FC] flex flex-row items-center justify-between  pr-2 hover:bg-[#5C59E8] hover:text-[#ffffff] rounded-md'>
                                            <a href="#" className='flex flex-row gap-2 text-[14px]  py-[10px]  px-3 '><img src={Images.product_logo} alt="product_logo" className='w-[18px] h-[18px]' />{sidebarOpen && "Product"}</a>{sidebarOpen && <img src={Images.down_Arrow} alt="down_arrow" height={7.52} width={12.83} className='text-[#667085]' />}
                                        </li>

                                        <li className=' flex flex-row items-center justify-between pr-2  text-[#667085] bg-[#F9f9FC] hover:bg-[#5C59E8] hover:text-[#ffffff] rounded-md'><a href="#" className='flex flex-row gap-2 text-[14px]  py-[10px]  px-3 items-center'><span className='flex gap-2'><img src={Images.order_logo} alt="order_logo" height={18} width={18} /> </span>{sidebarOpen && "Orders"}</a>{sidebarOpen && <span className='bg-[#F04438] w-[19px] h-[19px] rounded-full flex  items-center justify-center text-[10px] text-[#ffffff]'>2</span>}</li>

                                        <li className='text-[#667085] bg-[#F9f9FC] hover:bg-[#5C59E8] hover:text-[#ffffff] rounded-md'><a href="#" className='flex flex-row gap-2 text-[14px]  py-[10px]  px-3'><img src={Images.customer_logo} alt="customer_logo" height={18} width={18} />{sidebarOpen && "Customers"}</a></li>

                                        <li className='text-[#667085] bg-[#F9f9FC] hover:bg-[#5C59E8] hover:text-[#ffffff] rounded-md'><a href="#" className='flex flex-row gap-2 text-[14px]  py-[10px]  px-3'><img src={Images.seller_logo} alt="seller_logo" height={18} width={18} />{sidebarOpen && "Seller"}</a></li>

                                        <li className='text-[#667085] bg-[#F9f9FC] hover:bg-[#5C59E8] hover:text-[#ffffff] rounded-md'><a href="#" className='flex flex-row gap-2 text-[14px]  py-[10px]  px-3'><img src={Images.analytics_logo} alt="analytics_logo" height={18} width={18} />{sidebarOpen && "Analytics"}</a></li>
                                    </ul>
                                </div>
                            </nav>
                        </div>
                    </div>
                    <div className='flex flex-col  mt-6 mx-[18px] mb-6'>
                        <ul className='flex flex-col gap-2 justify-between'>
                            <li className='text-[#667085] bg-[#F9f9FC] hover:bg-[#5C59E8] hover:text-[#ffffff] rounded-md decoration-0'><a href="#" className='flex flex-row gap-2 text-[14px]  py-[10px]  px-3'><img src={Images.support} alt="analytics_logo" height={18} width={18} />{sidebarOpen && "Supports"}</a></li>
                            <li className='text-[#667085] bg-[#F9f9FC] hover:bg-[#5C59E8] hover:text-[#ffffff] rounded-md'><a href="#" className='flex flex-row gap-2 text-[14px]  py-[10px]  px-3'><img src={Images.settings} alt="analytics_logo" height={18} width={18} />{sidebarOpen && "Settings"}</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Sidebar
