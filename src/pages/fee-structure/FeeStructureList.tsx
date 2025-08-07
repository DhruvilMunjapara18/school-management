import { Link, useNavigate } from "react-router-dom";
import { Images } from "../../assets";
import Button from "../../components/ui/Button";
import InputField from "../../components/ui/form/InputField";
import Table from "../../components/ui/table/Table";
import Swal from "sweetalert2";
import React, { useState } from "react";
import useDebounce from "../../components/hook/useDebounce";
import {  feeStructureHeader } from "../../utils";
import { useDeleteFeeStructureMutation, useGetFeeStructureQuery } from "../../store/fee-structure/feeStructureApi";

const FeeStructureList = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchText, setSearchText] = useState<string>("");

  const debounceSearchText = useDebounce(searchText, 500);

  const { data, isLoading, refetch, isFetching } = useGetFeeStructureQuery({
    page: currentPage,
    search: debounceSearchText,
    limit: 10
  });
  console.log(data);
  

  const [deleteFeeStructure] = useDeleteFeeStructureMutation();

  const feeStructureItem = data?.data?.items || [];
  
  const handleDelete = (id: string) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You are about to delete this fee structure!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#5C59E8",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteFeeStructure(id).unwrap();
          Swal.fire("Deleted!", "The fee structure has been deleted.", "success");
          refetch();
        } catch (error) {
          Swal.fire("Error", "Failed to delete the fee structure.", "error");
        }
      }
    });
  };

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const trimValue = e.target.value.trim();
    setSearchText(trimValue);
    setCurrentPage(1);
  };

  const handleEdit = (id: string | number) => {
    navigate(`/fee-structure/${id}`);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="bg-[#F9F9FC] ">
      <div className="px-6 pt-8">
        <h1 className="text-[24px] font-[500] text-[#333843]">Fee Structure List</h1>

        {/* Breadcrumb  */}
        <div className="flex justify-between items-center">
          <div className="breadcrumb flex items-center gap-2">
            <Link
              to="/dashboard"
              className="text-[14px] text-[#5C59E8] font-[500]"
            >
              Dashboard
            </Link>
            <img
              src={Images.right_arrow}
              alt="arrow"
              className="w-[6px] h-[10px]"
            />
            <span className="text-[14px] text-[#5C59E8] font-[500]">
              Fee Structure List
            </span>
          </div>
          <Link to="/add-fee-structure">
            <Button variant="primary" icon={Images.add_icon}>
              Add Fee Structure
            </Button>
          </Link>
        </div>

        {/* Search */}
        <div className="pt-6 flex justify-between items-center">
          <InputField
            type="text"
            placeholder="Search fee structure..."
            name="search"
            icon={Images.search_icon}                                                         
            value={searchText}
            onChange={handleOnChange}
          />
          <div className="flex gap-2">
            <Button variant="calender" icon={Images.calender_icon}>
              Select Dates
            </Button>
            <Button variant="calender" icon={Images.filter_icon}>
              Filters
            </Button>
          </div>
        </div>

        {/* Table */}
        <div className="mt-6 border border-[#F0F1F3] rounded-md overflow-hidden">
          <Table
            data={feeStructureItem}
            onDelete={handleDelete}
            onEdit={handleEdit}
            isLoading={isLoading || isFetching}
            fallBackHeader={feeStructureHeader}
            currentPage={currentPage}
            totalPages={data?.data?.meta?.totalPages || 0}
            onPageChange={handlePageChange}
            pageSize={data?.data?.meta?.limit || 10}
            totalItems={data?.data?.meta?.total || 0}
            hasNextPage={data?.data?.meta?.hasNextPage || false}
            hasPreviousPage={data?.data?.meta?.hasPreviousPage || false}
          />
        </div>
      </div>
    </div>
  );
};

export default FeeStructureList;
