import { Link } from "react-router-dom";
import { Images } from "../../assets";
import Button from "../../components/ui/Button";
import InputField from "../../components/ui/form/InputField";
import Table from "../../components/ui/table/Table";
import React, { useState } from "react";
import useDebounce from "../../components/hook/useDebounce";
import { classSubjectHeader } from "../../utils";
import {
  useChangeEnrollmentStatusMutation,
  useGetEnrollmentQuery,
} from "../../store/enrollment/enrollmentApi";
import { toast } from "react-toastify";

const EnrollmentList = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchText, setSearchText] = useState<string>("");

  const [updateStatus] = useChangeEnrollmentStatusMutation();

  const debounceSearchText = useDebounce(searchText, 500);

  const { data, isLoading, isFetching, refetch } = useGetEnrollmentQuery(
    {
      page: currentPage,
      search: debounceSearchText,
      limit: 10
    },
    { refetchOnMountOrArgChange: true }
  );

  const enrollmentItem = data?.data?.items || [];

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value.trim());
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleToggleStatus = async (id: string, currentStatus: boolean) => {
    try {
      const newStatus = !currentStatus;
      const res = await updateStatus({ id, status: newStatus }).unwrap();

      if (res.status === 200) {
        toast.success(res?.message || "Status changed successfully!");
        refetch();
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to change status");
    }
  };

  return (
    <div className="px-6 pt-8">
      <h1 className="text-[24px] font-[500] text-[#333843]">Enrollment List</h1>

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
        <Link to="/enrollment-list/add-enrollment">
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

      <Table
        data={enrollmentItem}
        isLoading={isLoading || isFetching}
        fallBackHeader={classSubjectHeader}
        currentPage={currentPage}
        isViewIcon={true}
        isDeleteIcon={false}
        onToggleStatus={handleToggleStatus}
        showToggle={true}
        isEditIcon={false}
        totalPages={data?.data?.meta?.totalPages || 0}
        onPageChange={handlePageChange}
        pageSize={data?.data?.meta?.limit || 10}
        totalItems={data?.data?.meta?.total || 0}
        hasNextPage={data?.data?.meta?.hasNextPage || false}
        hasPreviousPage={data?.data?.meta?.hasPreviousPage || false}
      />
    </div>
  );
};

export default EnrollmentList;
