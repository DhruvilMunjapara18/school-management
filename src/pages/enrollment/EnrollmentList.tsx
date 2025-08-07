import { Link } from "react-router-dom";
import { Images } from "../../assets";
import Button from "../../components/ui/Button";
import InputField from "../../components/ui/form/InputField";
import Table from "../../components/ui/table/Table";
import React, { useState } from "react";
import useDebounce from "../../components/hook/useDebounce";
import { classSubjectHeader } from "../../utils";
import { useGetEnrollmentQuery } from "../../store/enrollment/enrollmentApi";

const EnrollmentList = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchText, setSearchText] = useState<string>("");

  const debounceSearchText = useDebounce(searchText, 500);

  const { data, isLoading, isFetching } = useGetEnrollmentQuery({
    page: currentPage,
    search: debounceSearchText,
  });
  console.log(data);

  const enrollmentItem = data?.data?.items || [];

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const trimValue = e.target.value.trim();
    setSearchText(trimValue);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="bg-[#F9F9FC] ">
      <div className="px-6 pt-8">
        <h1 className="text-[24px] font-[500] text-[#333843]">
          Class Subject List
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
              Class Enrollment List
            </span>
          </div>
          <Link to="/add-enrollment">
            <Button variant="primary" icon={Images.add_icon}>
              Add Enrollment
            </Button>
          </Link>
        </div>

        {/* Search */}
        <div className="pt-6 flex justify-between items-center">
          <InputField
            type="text"
            placeholder="Search enrollment..."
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
            data={enrollmentItem}
            isLoading={isLoading || isFetching}
            fallBackHeader={classSubjectHeader}
            currentPage={currentPage}
            isViewIcon={true}
            isDeleteIcon={false}
            isEditIcon={false}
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

export default EnrollmentList;
