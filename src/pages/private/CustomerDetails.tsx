import { Link } from 'react-router-dom'
import { Images } from '../../assets'
import Button from '../../components/ui/Button'
import CustomerCard from '../../components/ui/CustomerCard'

const CustomerDetails = () => {
    return (
        <>
            <div className='bg-[#F9F9FC] px-8 py-6 h-auto '>
                <div className=' flex  justify-between items-end'>
                    <div className='flex flex-col gap-2'>
                        <h1 className='text-[24px] font-[500]  text-[#333843]'>Customer Details</h1>
                        <div className='breadcrumb flex items-center gap-2'>
                            <Link to="#" className='text-[14px] text-[#5C59E8] font-[500]'>Dashboard</Link>
                            <img src={Images.right_arrow} alt="right arrow" className='w-[6px] h-[10px] ' />
                            <Link to="#" className='text-[14px] text-[#5C59E8] font-[500]'>Customer List</Link>
                            <img src={Images.right_arrow} alt="right arrow" className='w-[6px] h-[10px] ' />
                            <Link to="#" className='text-[14px] text-[#5C59E8] font-[500]'>Customer Details</Link>
                        </div>
                    </div>
                    <div className='flex gap-2'>
                        <Button icon={Images.export_icon} variant='export'>Export</Button>
                        <Button icon={Images.add_icon} variant='primary'>Add Customer</Button>
                    </div>
                </div>

                <div className='pt-6 flex  lg:flex-row  flex-col sm:justify-center sm:items-center lg:items-start gap-6'>
                    {/* left part profile */}
                    <div className='w-full max-w-[360px]  '>
                        <div className=' border border-[#E0E2E7]  px-2 rounded-[8px]   pt-2 '>
                            <div className='flex justify-center items-center relative max-w-[344px] h-[148px]  rounded-md   bg-[#5C59E8] mb-23'>
                                <img src={Images.userprofile} alt="userprofile" className='w-[164px] h-[164px] absolute top-16' />
                            </div>

                            <div className='flex  justify-center gap-2 items-center'>
                                <h1 className='text-4 font-[500] text-[#333843]'>Linda Blair</h1>
                                <p className='text-3 text-[#5C59E8] font-[600] bg-[#EFEFFD] rounded-full px-2 py-[3px]'>Premium</p>
                            </div>
                            <div className='text-center pt-2'>
                                <p className='text-3  text-[#667085] font-[500]'>@linda_blair32</p>
                            </div>
                            <div className='h-px w-full bg-[#E0E2E7] my-[18px]'></div>

                            <div className=' pl-8 flex flex-col gap-[18px] '>
                                {/* user ID */}
                                <div className='flex gap-1 items-center'>
                                    <div className='w-10 h-10 justify-center rounded-full border-4 bg-[#E0E2E7] border-[#F0F1F3] flex items-center'>
                                        <img src={Images.userid} alt="userid" className='w-[18px] h-[20px] ' />
                                    </div>

                                    <div>
                                        <p className='text-[14px] font-[500] text-[#4D5464]'>User ID</p>
                                        <p className='text-[14px] font-[500] text-[#1A1C21]'>ID-011221</p>
                                    </div>
                                </div>

                                {/*email  */}
                                <div className='flex gap-1 items-center '>
                                    <div className='w-10 h-10 justify-center rounded-full border-4 bg-[#E0E2E7] border-[#F0F1F3] flex items-center'>
                                        <img src={Images.mail_logo} alt="userid" className='w-[18px] h-[20px] ' />
                                    </div>
                                    <div>
                                        <p className='text-[14px] font-[500] text-[#4D5464]'>Billing Email</p>
                                        <p className='text-[14px] font-[500] text-[#1A1C21]'>lindablair@gmail.com</p>
                                    </div>
                                </div>
                                {/* phone number */}
                                <div className='flex gap-1 items-center '>
                                    <div className='w-10 h-10 justify-center rounded-full border-4 bg-[#E0E2E7] border-[#F0F1F3] flex items-center'>
                                        <img src={Images.phone_logo} alt="userid" className='w-[18px] h-[20px] ' />
                                    </div>
                                    <div>
                                        <p className='text-[14px] font-[500] text-[#4D5464]'>Phone Number</p>
                                        <p className='text-[14px] font-[500] text-[#1A1C21]'>050 414 8778</p>
                                    </div>
                                </div>
                                {/* address */}
                                <div className='flex gap-2 items-center '>
                                    <div className='w-10 h-10 justify-center rounded-full border-4 bg-[#E0E2E7] border-[#F0F1F3] flex items-center'>
                                        <img src={Images.location_logo} alt="userid" className='w-[16px] h-[19px] ' />
                                    </div>
                                    <div className='flex-1'>
                                        <p className='text-[14px] font-[500] text-[#4D5464]'>Delivery Address</p>
                                        <p className='text-[14px] font-[500] text-[#1A1C21]'>1833 Bel Meadow Drive, Fontana, California 92335, USA</p>
                                    </div>
                                </div>
                                {/* transaction */}
                                <div className='flex gap-2 items-center pb-6'>
                                    <div className='w-10 h-10 justify-center rounded-full border-4 bg-[#E0E2E7] border-[#F0F1F3] flex items-center'>
                                        <img src={Images.customercart_logo} alt="userid" className='w-[18px] h-[20px] ' />
                                    </div>
                                    <div>
                                        <p className='text-[14px] font-[500] text-[#4D5464]'>Latest Transaction</p>
                                        <p className='text-[14px] font-[500] text-[#1A1C21]'>12 December 2022</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* right side card */}
                    <div className='flex flex-col gap-3 w-full'>
                        <div className='flex gap-6  lg:flex-row flex-col  '>
                            <div className='w-1/2 sm:w-full'>
                                <CustomerCard orderId='302011'
                                    status='Processing'
                                    addedDate='12 Dec 2022'
                                    paymentMethod='visa'
                                    shippingMethod='Flat shipping'
                                />
                            </div>
                            <div className='w-1/2 sm:w-full'>
                                <CustomerCard orderId='302011'
                                    status='Processing'
                                    addedDate='12 Dec 2022'
                                    paymentMethod='visa'
                                    shippingMethod='Flat shipping'
                                />
                            </div>
                        </div>
                        <div className='w-full'>
                            <CustomerCard orderId='302011'
                                status='Processing'
                                addedDate='12 Dec 2022'
                                paymentMethod='visa'
                                shippingMethod='Flat shipping'
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CustomerDetails
