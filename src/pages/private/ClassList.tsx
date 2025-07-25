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

const ClassList = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchText, setSearchText] = useState("");

  const { data, isLoading, refetch } = useGetClassListQuery(
    {
      page: currentPage,
      search: searchText,
    },
    {
      refetchOnMountOrArgChange: true,
    }
  );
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

  // Filter logic
  const filterData = classItem.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );
  // console.log(filterData.length)
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filterData.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="bg-[#F9F9FC] min-h-screen overflow-y-auto">
      <div className="px-6 pt-8">
        <h1 className="text-[24px] font-[500] text-[#333843]">Class</h1>

        {/* Breadcrumb and Add Button */}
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

        {/* Search and Filter */}
        <div className="pt-6 flex justify-between items-center">
          <InputField
            type="text"
            placeholder="Search class..."
            name="search"
            icon={Images.search_icon}
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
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
        <div className="mt-6">
          {isLoading ? (
            <p className="text-gray-500">Loading...</p>
          ) : classItem.length > 0 ? (
            <>
              <Table
                data={classItem}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />

              {/* Pagination */}
              {totalItems > itemsPerPage && (
                <div className="">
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
            <p className="text-gray-500 mt-4">No classes found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClassList;
