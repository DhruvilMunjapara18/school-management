import React from 'react';
import { Images } from '../../assets';

interface DashboardCard {
    icon: string;
    title: string;
    value:string | number;
    change: string | number;
    bg: string;
    changeBackgroundColor: string;
    
}

const status:DashboardCard[] = [
  {
    icon: Images.cashchecked,
    title: 'Total Revenue',
    value: '$75,500',
    change: '+10%',  
    bg: 'bg-[#EFEFFD]',
    changeBackgroundColor: 'bg-[#E7F4EE]'
  },
  {
    icon: Images.cart,
    title: 'Total Sales',
    value: '31,500',
    change: '+15%',
    bg: 'bg-[#CFE7DC]',
    changeBackgroundColor: 'bg-[#E7F4EE]'

  },
  {
    icon: Images.scan,
    title: 'Product SKU',
    value: '247',
    change: '0%',
    bg: 'bg-[#FCDAD7]',
    changeBackgroundColor: 'bg-[#F0F1F3]'
  },
  {
    icon: Images.wallet,
    title: 'Balance',
    value: '$24,500',
    change: '-25%',
    bg: 'bg-[#FAE1CF]',
    changeBackgroundColor: 'bg-[#FEEDEC]'
  },
];

const DashBoardCard:React.FC= () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-6 py-8  ">
      {status.map((item, index) => (
        <div key={index} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
          <div className={`w-10 h-10 flex items-center justify-center border-4 border-[#EFEFFD] rounded-full ${item.bg}  mb-2`}>
            <img src={item.icon} alt={item.title} />
          </div>
          <p className="text-[16px] text-[#667085] pt-4">{item.title}</p>
          <div className="flex items-center gap-3 mt-1">
            <p className="text-2xl font-[500] text-[#333843]">{item.value}</p>
            <p className={`text-[12px] font-medium text-[#667085] rounded-full p-1 ${item.changeBackgroundColor}  `}>{item.change}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashBoardCard;
