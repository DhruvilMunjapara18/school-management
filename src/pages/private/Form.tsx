import React from 'react'
import { Link } from 'react-router-dom';
import { Images } from '../../assets/index';
import InputField from '../../components/ui-components/InputField';
import SelectField from '../../components/ui-components/SelectField';
import Button from '../../components/ui-components/Button';

const form = () => {
    const discountOptions = [
        { label: 'Flat', value: 'flat' },
        { label: 'Percentage', value: 'percentage' },
    ];
    return (
        <>
            <div className='px-6 pt-6 h-screen bg-[#F9F9FC]'>
                <div>
                    <h1 className='text-[24px] font-[500]  text-[#333843]'>Add Product</h1>
                    <div className='breadcrumb flex gap-2'>
                        <Link to="#" className='text-[14px] text-[#5C59E8] font-[500]'>Dashboard</Link>
                        <img src={Images.right_arrow} alt="right arrow" />
                        <Link to="#" className='text-[14px] text-[#5C59E8] font-[500]'>Product List</Link>
                        <img src={Images.right_arrow} alt="right arrow" />
                        <Link to="#" className='text-[14px] text-[#5C59E8] font-[500]'>Add Product</Link>
                    </div>
                </div>
                <div className='mt-6 bg-[#ffffff]'>
                    <div className='px-6 py-6'>
                        <h1 className='text-[18px] font-[800] text-[#1A1C21] '>Pricing</h1>
                        <form className=''>
                            <div className='mb-[14px] w-full '>
                                <label htmlFor="">Base Price</label>
                                <div className=''>
                                    <InputField type='number' placeholder='Type base price here. . .' name='price' icon={Images.symbol} />
                                </div>
                            </div>

                            <div className='flex gap-[14px]'>
                                {/* left part */}
                                <div className='w-1/2'>
                                    <div className='pb-[14px] '>
                                        <label htmlFor="" className='pb-1'>Discount Type</label>
                                        <SelectField label='type' options={discountOptions} placeholder='Select discount type' />
                                    </div>
                                    <div className='pb-[14px] '>
                                        <label htmlFor="" className='pb-1'>Tax Class</label>
                                        <SelectField label='type' options={discountOptions} placeholder='Select discount type' />
                                    </div>
                                </div>
                                {/* right part */}
                                <div className='w-1/2 mt-1'>
                                    <div className='pb-[14px] '>
                                        <label htmlFor="" className='pb-1'>Discount Percentage (%)</label>
                                        <InputField type='number' placeholder='Type discount percentage...' name='discount' />
                                    </div>
                                    <div className='pb-[14px] mt-1'>
                                        <label htmlFor="" className=''>VAT Amount (%)</label>
                                        <InputField type='number' placeholder='Type VAT amount' name='VAT' />
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>

                <div className='flex justify-end items-center mt-[29px] gap-[14px] '>
                    <Button className='bg-[#858D9D]' variant='secondary' icon={Images.close_icon}>Cancle</Button>
                    <Button variant='primary' icon={Images.add_icon}>Add Product</Button>
                </div>
            </div>
        </>
    )
}

export default form;
