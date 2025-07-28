import React from "react";
import moment from "moment";
import { Images } from "../../assets";

interface ProductTableProps {
  data: any[];
  onDelete: (id: number | string) => void;
  onEdit: (id: number | string) => void;
  isLoading: boolean;
  fallBackHeader: string[];
}

const Table: React.FC<ProductTableProps> = ({
  data,
  onDelete,
  onEdit,
  fallBackHeader,
  isLoading,
}) => {
  const formatDate = (value: any) => {
    return typeof value === "string" &&
      moment(value, moment.ISO_8601, true).isValid()
      ? moment(value).format("DD-MM-YY")
      : value;
  };

  const headerKeys = data.length > 0 ? Object.keys(data[0]) : fallBackHeader;

  return (
    <div className="border border-[#F0F1F3] rounded-md max-h-[456px] overflow-y-auto">
      <table className="w-full text-sm">
        <thead className="bg-[#F9F9FC] text-[#667085] sticky top-0 z-10">
          <tr>
            {headerKeys.map((key) => (
              <th key={key} className="px-6 py-4 text-left capitalize">
                {key}
              </th>
            ))}
            <th className="px-6 py-4 text-left">Action</th>
          </tr>
        </thead>
        <tbody className="bg-white">
          {isLoading ? (
            <tr>
              <td colSpan={headerKeys.length + 1} className="text-center py-10">
                <div className="flex justify-center items-center gap-2">
                  <div className="w-5 h-5 border-2 border-gray-600 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm text-gray-500">Loading...</span>
                </div>
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td
                colSpan={headerKeys.length + 1}
                className="text-center py-10 text-gray-500 text-sm"
              >
                No data found.
              </td>
            </tr>
          ) : (
            data.map((item, index) => (
              <tr key={index} className="border-t border-[#F0F1F3]">
                {headerKeys.map((key) => {
                  const value = item[key];

                  if (key === "status") {
                    return (
                      <td
                        key={key}
                        className="px-[22px] py-[30px] text-[#667085] font-[600] text-[14px]"
                      >
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            value
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {value ? "Active" : "Inactive"}
                        </span>
                      </td>
                    );
                  }

                  const displayValue = formatDate(value);

                  return (
                    <td
                      key={key}
                      className="px-[22px] py-[30px] text-[#667085] font-[600] text-[14px]"
                    >
                      {displayValue}
                    </td>
                  );
                })}
                <td className="px-[22px] py-[22px] flex items-center space-x-2">
                  <button>
                    <img
                      src={Images.view_icon}
                      alt="view"
                      className="w-[17px] h-[11px] cursor-pointer"
                    />
                  </button>
                  <button onClick={() => onEdit(item.id)}>
                    <img
                      src={Images.edit_icon}
                      alt="edit"
                      className="w-[15px] h-[15px] cursor-pointer"
                    />
                  </button>
                  <button onClick={() => onDelete(item.id)}>
                    <img
                      src={Images.delete_icon}
                      alt="delete"
                      className="w-[14px] h-[16px] cursor-pointer"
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
