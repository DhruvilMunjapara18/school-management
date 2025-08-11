import { Link } from "react-router-dom";
import { Images } from "../../assets";
import Button from "../../components/ui/Button";
import InputField from "../../components/ui/form/InputField";
import Table from "../../components/ui/table/Table";
import React, { useState } from "react";
import useDebounce from "../../components/hook/useDebounce";
import { feeStructureHeader } from "../../utils";
import { useGetPayFeeStudentQuery } from "../../store/payFee-Student/payFeeStudentApi";
import PaymentModal from "../../components/modal/PaymentModal";

const PayStudentFeeList = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchText, setSearchText] = useState<string>("");
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const debounceSearchText = useDebounce(searchText, 500);

  const { data, isLoading, isFetching } = useGetPayFeeStudentQuery({
    page: currentPage,
    search: debounceSearchText,
    limit: 10,
  });

  const feeStructureItem = data?.data?.items || [];

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const trimValue = e.target.value.trim();
    setSearchText(trimValue);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handlePayNow = (rowData: any) => {
    setSelectedRow(rowData);
    setOpenModal(true);
  };

  return (
    <div className="bg-[#F9F9FC] h-full">
      <div className="px-6 pt-8">
        <h1 className="text-[24px] font-[500] text-[#333843]">
          Pay Student Fee List
        </h1>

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
              Pay Student Fee List
            </span>
          </div>
          <Link to="/fee-structure-list/add-fee-structure">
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
            isLoading={isLoading || isFetching}
            fallBackHeader={feeStructureHeader}
            currentPage={currentPage}
            totalPages={data?.data?.meta?.totalPages || 0}
            onPageChange={handlePageChange}
            pageSize={data?.data?.meta?.limit || 10}
            totalItems={data?.data?.meta?.total || 0}
            hasNextPage={data?.data?.meta?.hasNextPage || false}
            hasPreviousPage={data?.data?.meta?.hasPreviousPage || false}
            isDeleteIcon={false}
            isEditIcon={false}
            isViewIcon={false}
            showButton={true}
            onPayNow={handlePayNow}
          />
          {openModal && (
            <PaymentModal
              onClose={() => setOpenModal(false)}
              open={openModal}
              rowData= {selectedRow}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default PayStudentFeeList;
