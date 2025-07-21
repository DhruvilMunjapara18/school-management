import React from 'react';
import { Images } from '../../assets';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const handlePrevious = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className="flex justify-center items-center space-x-2 ">
      <button
        onClick={handlePrevious}
        disabled={currentPage === 1}
        className="px-2 py-2 rounded bg-[#DEDEFA] text-[#5C59E8] disabled:opacity-50"
      >
         <img src={Images.left_icon} alt="left" className='w-[6px] h-[11px] text-[#5C59E8]'/>  
      </button>

      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i + 1}
          onClick={() => onPageChange(i + 1)}
          className={`px-2  rounded ${
            currentPage === i + 1
              ? 'bg-[#5C59E8] text-[#ffffff]'
              : 'bg-[#DEDEFA] text-[#5C59E8]'
          }`}
        >
          {i + 1}
        </button>
      ))}

      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className="px-2 py-2 rounded bg-[#DEDEFA] text-[#5C59E8] disabled:opacity-50"
      >
         <img src={Images.pagination_rightarrow} alt="right_arrow" className='w-[6px] h-[11px] '/>
      </button>
    </div>
  );
};

export default Pagination;
