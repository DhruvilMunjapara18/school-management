import React from 'react';
import { Images } from '../../assets';

interface CardProps {
    orderId: string;
    status: string;
    addedDate: string;
    paymentMethod: string;
    shippingMethod: string;
}

const Card: React.FC<CardProps> = ({
    orderId,
    status,
    addedDate,
    paymentMethod,
    shippingMethod,

}) => {
    return (
        <div className="bg-[#ffffff] border border-[#E0E2E7] rounded-[8px] p-4 sm:p-6">
            <div className="flex   items-center gap-3 mb-5">
                <p className="text-[18px] font-[500] text-[#1A1C21]">Order #{orderId}</p>
                <span className="text-[14px] bg-[#FDF1E8] text-[#E46A11] font-medium px-2 py-1 rounded-full">
                    {status}
                </span>
            </div>
            <div className='flex flex-col gap-[14px]'>
                {/* Added Date */}
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 justify-center rounded-full border-4 bg-[#E0E2E7] border-[#F0F1F3] flex items-center">
                            <img src={Images.added_icon} alt="calendar" className="w-[18px] h-5" />
                        </div>
                        <p className="text-[14px] text-[#4D5464] font-medium">Added</p>
                    </div>
                    <p className="text-[14px] text-[#1A1C21] font-medium">{addedDate}</p>
                </div>

                {/* Payment Method */}
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-full bg-[#E0E2E7] border-4 border-[#F0F1F3] flex items-center justify-center">
                            <img src={Images.payment_icon} alt="payment" className="w-5 h-5" />
                        </div>
                        <p className="text-[14px] text-[#4D5464] font-medium">Payment Method</p>
                    </div>
                    <p className="text-[14px] text-[#1A1C21] font-medium">{paymentMethod}</p>
                </div>

                {/* Shipping Method */}
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-full bg-[#E0E2E7] border-4 border-[#F0F1F3] flex items-center justify-center">
                            <img src={Images.shipping_icon} alt="shipping" className="w-5 h-5" />
                        </div>
                        <p className="text-[14px] text-[#4D5464] font-medium">Shipping Method</p>
                    </div>
                    <p className="text-[14px] text-[#1A1C21] font-medium">{shippingMethod}</p>
                </div>
            </div>
        </div>
    );
};

export default Card;
