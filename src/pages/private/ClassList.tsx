import { Link } from "react-router-dom";
import { Images } from "../../assets";
import Button from "../../components/ui/Button";
import InputField from "../../components/ui/InputField";
import Table from "../../components/ui/Table";
import Swal from "sweetalert2";
import {
  useDeleteClassMutation,
  useGetClassListQuery,
} from "../../store/class/classApi";

const ClassList = () => {
  const { data, isLoading, refetch } = useGetClassListQuery();
  console.log(data);
  const [deleteClass] = useDeleteClassMutation();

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
        // delete function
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

  return (
    <div className="bg-[#F9F9FC] h-auto overflow-y-auto">
      <div className="px-6 pt-8">
        <h1 className="text-[24px] font-[500] text-[#333843]">Class</h1>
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
              alt="right arrow"
              className="w-[6px] h-[10px]"
            />
            <Link
              to="/classlist"
              className="text-[14px] text-[#5C59E8] font-[500]"
            >
              Class List
            </Link>
          </div>

          <div>
            <Link to="/addclass">
              <Button variant="primary" icon={Images.add_icon}>
                Add Class
              </Button>
            </Link>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="pt-6 flex justify-between">
          <InputField
            type="text"
            placeholder="Search class..."
            name="text"
            icon={Images.search_icon}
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
          ) : (
            <Table data={data?.data?.items || []} onDelete={handleDelete} />
          )}
        </div>

        {/* Pagination or Footer */}
        <div className="bg-white rounded-md px-6 py-5 flex justify-between items-center mb-8">
          <p className="text-[14px] font-[500] text-[#667085]">
            Showing <span className="text-[#5C59E8]">1</span> to{" "}
            <span className="text-[#5C59E8]">5</span> of{" "}
            <span className="text-[#5C59E8]">20</span> results
          </p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border rounded-md text-sm text-gray-500 hover:bg-gray-100">
              Prev
            </button>
            <button className="px-3 py-1 border rounded-md text-sm bg-[#5C59E8] text-white">
              1
            </button>
            <button className="px-3 py-1 border rounded-md text-sm hover:bg-gray-100">
              2
            </button>
            <button className="px-3 py-1 border rounded-md text-sm hover:bg-gray-100">
              3
            </button>
            <button className="px-3 py-1 border rounded-md text-sm text-gray-500 hover:bg-gray-100">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassList;
