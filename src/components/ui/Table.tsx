// components/ProductTable.tsx
import React from "react";
import { Images } from "../../assets";

interface Product {
  id: number;
  name: string;
  academicYear: string;
  status: boolean;
  createdAt: string;
}
interface ProductTableProps {
  data: any[];
  onDelete: (id: number) => void;
  onEdit: (id:number) => void;
}

const Table: React.FC<ProductTableProps> = ({ data, onDelete, onEdit }) => {
  // const tableHeader = data.length > 0 ? Object.keys(data[0]) : [];
  const formData = (newDate: string) => {
    const date = new Date(newDate);
    return date.toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="mt-6 max-h-[456px] overflow-y-auto">
      <table className="w-full text-sm border border-gray-200 rounded-md overflow-hidden">
        <thead className="bg-gray-100 text-gray-600 ">
          <tr>
            <th className="px-[22px] py-[18px] text-left">Id</th>
            <th className="px-[22px] py-[18px] text-left">Name</th>
            <th className="px-[22px] py-[18px] text-left">AcademicYear</th>
            <th className="px-[22px] py-[18px] text-left">Status</th>
            <th className="px-[22px] py-[18px] text-left">CreatedAt</th>
            <th className="px-[22px] py-[18px] text-left">Action</th>
          </tr>
        </thead>
        <tbody className="bg-white">
          {data.map((item) => (
            <tr key={item.id} className="border-t border-[#F0F1F3]">
              <td className="px-[22px] py-[30px] text-[#5C59E8] font-[600] text-[14px] cursor-pointer">
                {item.id}
              </td>
              <td className="px-[22px] py-[30px] text-[#667085] font-[600] text-[14px]">
                {item.name}
              </td>
              <td className="px-[22px] py-[30px] text-[#667085] font-[600] text-[14px]">
                {item.academicYear}
              </td>
              <td className="px-[22px] py-[30px] text-[#667085] font-[600] text-[14px]">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium 
                  ${
                    item.status
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {item.status ? "Active" : "Inactive"}
                </span>
              </td>
              <td className="px-[22px] py-[18px]">
                {formData(item.createdAt)}
              </td>
              <td className="px-[22px] py-[22px] flex items-center space-x-2">
                {/* <button>
                  <img
                    src={Images.view_icon}
                    alt=""
                    className="w-[17px] h-[11px] text-gray-500 cursor-pointer "
                  />
                </button> */}
                <button onClick={()=>onEdit(item.id)}>
                  <img
                    src={Images.edit_icon}
                    alt=""
                    className="w-[15px] h-[15px] text-gray-500 cursor-pointer"
                  />
                </button>
                <button onClick={() => onDelete(item.id)}>
                  <img
                    src={Images.delete_icon}
                    alt=""
                    className="w-[14px] h-[16px] text-gray-500 cursor-pointer"
                  />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
