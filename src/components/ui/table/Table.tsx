import React from "react";
import moment from "moment";
import { Images } from "../../../assets";
import Pagination from "./Pagination";
import LoadingSpinner from "../LoadingSpinner";
import { Link } from "react-router-dom";

interface ProductTableProps {
  data: any[];
  onDelete?: (id: string) => void;
  onEdit?: string;
  isLoading: boolean;
  fallBackHeader: string[];

  isEditIcon?: boolean;
  isDeleteIcon?: boolean;
  isViewIcon?: boolean;
  showButton?: boolean;
  onPayNow?: (rowData: any) => void;
  showToggle?: boolean;
  onToggleStatus?: (id: string, currentStatus: boolean) => void;

  // Pagination Props
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

const Table: React.FC<ProductTableProps> = ({
  data,
  onDelete,
  onEdit,
  fallBackHeader,
  isLoading,
  isDeleteIcon = true,
  isEditIcon = true,
  isViewIcon = true,
  showButton = false,
  showToggle = false,
  onPayNow,
  onToggleStatus,
  currentPage,
  totalPages,
  pageSize,
  totalItems,

  onPageChange,
  hasNextPage,
  hasPreviousPage,
}) => {
  const formatDate = (value: string | number): string => {
    const date = moment(value, ["MM-DD-YY", moment.ISO_8601], true);
    return date.isValid() ? date.format("DD-MM-YYYY") : String(value);
  };

  const isDateField = (value: any): boolean => {
    return (
      typeof value === "string" &&
      moment(value, ["MM-DD-YY", moment.ISO_8601], true).isValid()
    );
  };

  const excludedKeys = [
    "profilePicture",
    "dob",
    "phoneNumber",
    "role",
    "classId",
    "userId",
    "subjectId",
    "subjectCode",
    "studentId",
  ];

  const headerKeys = (
    data.length > 0 ? Object.keys(data[0]) : fallBackHeader
  ).filter((key) => !excludedKeys.includes(key));

  return (
    <div className="border mt-6 mb-4 border-[#F0F1F3] rounded-md   flex flex-col ">
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-sm">
          <thead className="bg-[#F9F9FC]  text-[#667085] sticky top-0 z-10">
            <tr>
              {headerKeys.map((key) => (
                <th key={key} className="px-6 py-4 capitalize">
                  {key}
                </th>
              ))}
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white text-center">
            {isLoading ? (
              <tr>
                <td colSpan={headerKeys.length + 1} className="py-10">
                  <LoadingSpinner text="Loading..." size={20} />
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td
                  colSpan={headerKeys.length + 1}
                  className="py-10 text-gray-500 text-sm"
                >
                  No data found.
                </td>
              </tr>
            ) : (
              data.map((item, index) => (
                <tr key={index} className="border-t border-[#F0F1F3]">
                  {headerKeys.map((key) => {
                    const value = item[key];

                    if (key.toLowerCase() === "status") {
                      return (
                        <td
                          key={key}
                          className="px-[22px] py-[30px] text-[#667085] font-[600] text-[14px]"
                        >
                          <div className="flex items-center gap-3 justify-center">
                            {/* Status Label */}
                            <span
                              className={`px-3 py-1 rounded-full text-[14px] font-medium ${
                                value
                                  ? "bg-green-100 text-green-700"
                                  : "bg-red-100 text-red-700"
                              }`}
                            >
                              {value ? "Active" : "Inactive"}
                            </span>

                            {/* Toggle Switch */}
                            {showToggle && (
                              <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={Boolean(value)}
                                  onChange={() =>
                                    onToggleStatus?.(
                                      item.id,
                                      Boolean(item.status)
                                    )
                                  }
                                  className="sr-only peer"
                                />
                                <div
                                  className="w-11 h-6 bg-gray-200 peer-focus:outline-none 
                peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer 
                peer-checked:after:translate-x-full peer-checked:after:border-white 
                after:content-[''] after:absolute after:top-[2px] after:left-[2px] 
                after:bg-white after:border-gray-300 after:border after:rounded-full 
                after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"
                                ></div>
                              </label>
                            )}
                          </div>
                        </td>
                      );
                    }

                    return (
                      <td
                        key={key}
                        className="px-[22px] py-[30px] text-[#667085] font-[600] text-[14px]"
                      >
                        {isDateField(value) ? formatDate(value) : value ?? "-"}
                      </td>
                    );
                  })}

                  <td className="px-[22px] py-[30px] text-center">
                    <div className="flex justify-center gap-2">
                      {isViewIcon && (
                        <button>
                          <img
                            src={Images.view_icon}
                            alt="view"
                            className=" cursor-pointer"
                          />
                        </button>
                      )}

                      {isEditIcon && (
                        <Link to={`${onEdit}/${item.id}`}>
                          <img
                            src={Images.edit_icon}
                            alt="edit"
                            className=" cursor-pointer"
                          />
                        </Link>
                      )}

                      {isDeleteIcon && (
                        <button onClick={() => onDelete?.(item.id)}>
                          <img
                            src={Images.delete_icon}
                            alt="delete"
                            className=" cursor-pointer"
                          />
                        </button>
                      )}

                      {showButton &&
                        (item.feeStatus === "paid" ? (
                          <button
                            className="py-2 px-2 cursor-not-allowed text-white rounded bg-green-600"
                            disabled={item?.feeStatus === "paid"}
                          >
                            Paid
                          </button>
                        ) : (
                          <button
                            className="py-2 px-2 cursor-pointer text-white rounded bg-red-600 hover:bg-red-500"
                            onClick={() => {
                              onPayNow?.(item?.id);
                            }}
                          >
                            Pay Now
                          </button>
                        ))}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {!isLoading && data.length > 0 && (
        <div className="border-t border-[#F0F1F3] w-full">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={onPageChange}
            pageSize={pageSize}
            totalItems={totalItems}
            hasNextPage={hasNextPage}
            hasPreviousPage={hasPreviousPage}
          />
        </div>
      )}
    </div>
  );
};

export default Table;
