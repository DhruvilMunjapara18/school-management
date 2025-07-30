import React from "react";
import { Images } from "../../../assets";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  pageSize,
  totalItems,
  onPageChange,
  hasNextPage,
  hasPreviousPage,
}) => {
  const handlePrevious = () => {
    if (hasPreviousPage || currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (hasNextPage || currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const startIndex = (currentPage - 1) * pageSize + 1;
  const endIndex = Math.min(startIndex + pageSize - 1, totalItems);

  return (
    <div className="flex   justify-between items-center space-y-2 px-[22px] py-[22px]   bg-[#ffffff] border-[#F0F1F3] ">
      <div className="flex justify-center items-center">
        <p className="text-sm text-gray-600">
          Showing <span className="font-medium">{startIndex}</span> -{" "}
          <span className="font-medium">{endIndex}</span> of{" "}
          <span className="font-medium">{totalItems}</span>
        </p>
      </div>
      <div className="flex items-center gap-2 ">
        <button
          onClick={handlePrevious}
          disabled={currentPage === 1}
          className="px-2 py-2 rounded bg-[#DEDEFA] text-[#5C59E8] disabled:opacity-50 cursor-pointer"
        >
          <img src={Images.left_icon} alt="left" className="w-[6px] h-[11px]" />
        </button>

        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i + 1}
            onClick={() => onPageChange(i + 1)}
            className={`px-2 rounded cursor-pointer ${
              currentPage === i + 1
                ? "bg-[#5C59E8] text-[#ffffff]"
                : "bg-[#DEDEFA] text-[#5C59E8]"
            }`}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className="px-2 py-2 rounded bg-[#DEDEFA] text-[#5C59E8] disabled:opacity-50 cursor-pointer"
        >
          <img
            src={Images.pagination_rightarrow}
            alt="right"
            className="w-[6px] h-[11px] cursor-pointer"
          />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
