import React from "react";
import { Images } from "../../assets";
import moment from "moment";

interface ProductTableProps {
  data: any[];
  onDelete: (id: number) => void;
  onEdit: (id: number) => void;
  isLoading: boolean;
}

const Table: React.FC<ProductTableProps> = ({
  data,
  onDelete,
  onEdit,
  isLoading,
}) => {
  const formDate = (date: string) => moment(date).format("DD-MM-YY");
  const headerKeys =
    data.length > 0
      ? Object.keys(data[0])
      : ["id", "name", "academicYear", "status", "created At"];
  return (
    <div className="border border-[#F0F1F3] rounded-md max-h-[456px] overflow-y-auto">
      <table className="w-full text-sm">
        <thead className="bg-[#F9F9FC] text-[#667085]  sticky top-0 z-10">
          <tr>
            {headerKeys.map((key) => (
              <th key={key} className="px-6 py-4 text-left capitalize">
                {key === "createdAt" ? "Created At" : key}
              </th>
            ))}
            <th className="px-6 py-4 text-left">Action</th>
          </tr>
        </thead>
        <tbody className="bg-white">
          {isLoading ? (
            <tr>
              <td colSpan={6} className="text-center py-10">
                <div className="flex justify-center items-center gap-2">
                  <div className="w-5 h-5 border-2 border-gray-600 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm text-gray-500">Loading...</span>
                </div>
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td
                colSpan={6}
                className="text-center py-10 text-gray-500 text-sm"
              >
                No classes found.
              </td>
            </tr>
          ) : (
            data.map((item) => (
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
                  {formDate(item.createdAt)}
                </td>
                <td className="px-[22px] py-[22px] flex items-center space-x-2">
                  <button>
                    <img
                      src={Images.view_icon}
                      alt=""
                      className="w-[17px] h-[11px] text-gray-500 cursor-pointer "
                    />
                  </button>
                  <button onClick={() => onEdit(item.id)}>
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
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
