import { Link, useNavigate } from "react-router-dom";
import { Images } from "../../assets";
import Button from "../../components/ui/Button";
import InputField from "../../components/ui/InputField";
import Table from "../../components/ui/Table";
import Swal from "sweetalert2";
import {
  useDeleteClassMutation,
  useGetClassListQuery,
} from "../../store/class/classApi";
import { useState } from "react";
import Pagination from "../../components/ui/Pagination";
import useDebounce from "../../components/hook/useDebounce";

const ClassList = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchText, setSearchText] = useState<string>("");

  const debounceSearchText = useDebounce(searchText, 500);

  const { data, isLoading, refetch, isFetching } = useGetClassListQuery({
    page: currentPage,
    search: debounceSearchText,
  });
  const [deleteClass] = useDeleteClassMutation();

  const classItem = data?.data?.items || [];
  const paginationItem = data?.data?.meta || [];
  const totalItems = paginationItem?.total;
  const itemsPerPage = paginationItem.limit;

  const handleDelete = (id: number) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You are about to delete this class!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#5C59E8",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteClass(id).unwrap();
          Swal.fire("Deleted!", "The class has been deleted.", "success");
          refetch();
        } catch (error) {
          Swal.fire("Error", "Failed to delete the class.", "error");
        }
      }
    });
  };

  const handleEdit = (id: number) => {
    navigate(`/classes/edit/${id}`);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="bg-[#F9F9FC] h-screen  ">
      <div className="px-6 pt-8">
        <h1 className="text-[24px] font-[500] text-[#333843]">Class</h1>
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
            <Link
              to="/classlist"
              className="text-[14px] text-[#5C59E8] font-[500]"
            >
              Class List
            </Link>
          </div>
          <Link to="/addclass">
            <Button variant="primary" icon={Images.add_icon}>
              Add Class
            </Button>
          </Link>
        </div>

        {/* Search  */}
        <div className="pt-6 flex justify-between items-center">
          <InputField
            type="text"
            placeholder="Search class..."
            name="search"
            icon={Images.search_icon}
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              setCurrentPage(1);
            }}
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
        <div className="mt-6 border border-[#F0F1F3] rounded ">
          {isLoading ? (
            <div className="flex justify-center items-center space-x-2">
              <div className="w-5 h-5 border-2 border-gray-600 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm text-gray-500">Loading...</span>
            </div>
          ) : classItem.length > 0 ? (
            <>
              <Table
                data={classItem}
                onDelete={handleDelete}
                onEdit={handleEdit}
                isLoading={isFetching}
              />

              {/* Pagination */}
              {totalItems > itemsPerPage && (
                <div>
                  <Pagination
                    currentPage={currentPage}
                    totalPages={paginationItem.totalPages}
                    onPageChange={handlePageChange}
                    pageSize={itemsPerPage}
                    totalItems={paginationItem.total}
                  />
                </div>
              )}
            </>
          ) : (
            <div className="flex justify-center items-center">

              <p className="text-gray-500 mt-4 ">No classes found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClassList;
