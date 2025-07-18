// components/ProductTable.tsx
import React from 'react';
import { Images } from '../../assets';

interface Product {
  sku: string;
  category: string;
  stock: number;
  price: string;
  status: 'Published' | 'Draft' | 'Out of Stock' | 'Low Stock';
  added: string;
}
interface ProductTableProps {
  data: Product[];
}

const getStatusClass = (status: string) => {
  if (status === 'Published') {
    return 'bg-[#E7F4EE] text-[#0D894F]'
  }
  else if (status === 'Draft') {
    return 'bg-[#F0F1F3] text-[#667085]';
  }
  else if (status === 'Out of Stock') {
    return 'bg-[#FEEDEC] text-[#F04438]';
  }
  else if (status === 'Stock') {
    return 'bg-[#FEEDEC] text-[#F04438]';
  }
  else if (status === 'Low Stock') {
    return 'bg-[#FDF1E8] text-[#E46A11]';
  }
  else {
    return '';
  }

};

const Table: React.FC<ProductTableProps> = ({ data }) => {
  return (
    <div className="mt-6 max-h-[456px] overflow-y-auto">

      <table className="w-full text-sm border border-gray-200 rounded-md overflow-hidden">
        <thead className="bg-gray-100 text-gray-600  ">
          <tr className=' '>
            <th className="px-[22px] py-[18px] text-left">SKU</th>
            <th className="px-[22px] py-[18px] text-left">Stock</th>
            <th className="px-[22px] py-[18px] text-left">Category</th>
            <th className="px-[22px] py-[18px] text-left">Price</th>
            <th className="px-[22px] py-[18px] text-left">Status</th>
            <th className="px-[22px] py-[18px] text-left">Added</th>
            <th className="px-[22px] py-[18px] text-left">Action</th>
          </tr>
        </thead>
        <tbody className="bg-white">
          {data.map((item) => (
            <tr key={item.sku} className="border-t border-gray-200">
              <td className="px-[22px] py-[30px] text-[#5C59E8] font-[600] text-[14px] cursor-pointer">{item.sku}</td>
              <td className="px-[22px] py-[30px] text-[#667085] font-[600] text-[14px]">{item.category}</td>
              <td className="px-[22px] py-[30px] text-[#667085] font-[600] text-[14px]">{item.stock}</td>
              <td className="px-[22px] py-[30px] text-[#667085] font-[600] text-[14px]">{item.price}</td>
              <td className="px-[22px] py-[30px] text-[#667085] font-[600] text-[14px]">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusClass(item.status)}`}
                >
                  {item.status}
                </span>
              </td>
              <td className="px-[22px] py-[18px]">{item.added}</td>
              <td className="px-[22px] py-[22px] flex items-center space-x-2">
                <img src={Images.view_icon} alt="" className="w-[17px] h-[11px] text-gray-500 cursor-pointer " />
                <img src={Images.edit_icon} alt="" className="w-[15px] h-[15px] text-gray-500 cursor-pointer" />
                <img src={Images.delete_icon} alt="" className="w-[14px] h-[16px] text-gray-500 cursor-pointer" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
