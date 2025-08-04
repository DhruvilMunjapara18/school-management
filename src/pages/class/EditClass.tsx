import { Link, useNavigate, useParams } from "react-router-dom";
import { Images } from "../../assets";
import InputField from "../../components/ui/form/InputField";
import SelectField from "../../components/ui/form/SelectField";
import Button from "../../components/ui/Button";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import type React from "react";
import {
  useEditClassMutation,
  useGetSingleClassQuery,
} from "../../store/class/classApi";
import { toast } from "react-toastify";
import { useEffect } from "react";

const academicYears = [
  { value: "2020-2021", label: "2020 - 2021" },
  { value: "2021-2022", label: "2021 - 2022" },
  { value: "2022-2023", label: "2022 - 2023" },
  { value: "2023-2024", label: "2023 - 2024" },
  { value: "2024-2025", label: "2024 - 2025" },
  { value: "2025-2026", label: "2025 - 2026" },
  { value: "2026-2027", label: "2026 - 2027" },
  { value: "2027-2028", label: "2027 - 2028" },
  { value: "2028-2029", label: "2028 - 2029" },
  { value: "2025-2030", label: "2025 - 2030" },
];

interface FormData {
  name: string;
  academicYear: string;
}
const schema = yup.object().shape({
  name: yup.string().required("Class Name is required"),
  academicYear: yup.string().required("Academic Year is required"),
});

const EditClass: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: "onChange",
  });
  const { data: classData, isLoading } = useGetSingleClassQuery(String(id));
  const [editClass, { isLoading: isUpdating }] = useEditClassMutation();

  useEffect(() => {
    if (classData?.data) {
      setValue("name", classData?.data?.name);
      setValue("academicYear", classData?.data?.academicYear);
    }
  }, [classData, setValue]);

  const onSubmit = async (formData: FormData) => {
    try {
      const res = await editClass({
        id: id || "",
        name: formData.name,
        academicYear: formData.academicYear,
      }).unwrap();
      if (res.status === 200) {
        console.log("data", res);
        toast.success("Class updated successfully");
        navigate("/classlist");
      }
    } catch (error: any) {
      console.error(error);
      toast.error(
        error?.data?.data?.errors?.name[0] ??
          error?.data?.message ??
          "Failed to update class"
      );
    }
  };

  if (isLoading || !classData?.data) {
    return (
      <div className="flex  items-center justify-center h-40">
        <div className="flex flex-row  gap-2 items-center">
          <div className="w-6 h-6 border-2  border-gray-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-2 text-sm text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-6 pt-6 h-screen bg-[#F9F9FC]">
      <div>
        <h1 className="text-[24px] font-[500] text-[#333843]">Edit Class</h1>
        <div className="breadcrumb flex gap-2">
          <Link
            to="/dashboard"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Dashboard
          </Link>
          <img src={Images.right_arrow} alt="right arrow" />
          <Link
            to="/classlist"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Class List
          </Link>
          <img src={Images.right_arrow} alt="right arrow" />
          <Link
            to="/addclass"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Edit Class
          </Link>
        </div>
      </div>

      <div className="mt-6 ">
        <div className="px-6 py-6 bg-white">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-[14px] w-full">
              <label className="font-medium text-2xl">Class Details</label>
            </div>

            <div className="flex gap-[14px]">
              {/* Class Name */}
              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.name ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    Class Name*
                  </label>
                  <InputField
                    {...register("name")}
                    type="text"
                    placeholder="Enter class name"
                    name="name"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm">
                      {errors.name.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Academic Year */}
              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.name ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    Academic Year*
                  </label>
                  <Controller
                    name="academicYear"
                    control={control}
                    render={({ field }) => (
                      <SelectField
                        options={academicYears}
                        placeholder="Select year"
                        value={
                          academicYears.find(
                            (opt) => opt.value === field.value
                          ) || null
                        }
                        onChange={(selected) => field.onChange(selected?.value)}
                      />
                    )}
                  />
                  {errors.academicYear && (
                    <p className="text-red-500 text-sm">
                      {errors.academicYear.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end items-center mt-[29px] gap-[14px]">
              <Link to="/classlist">
                <Button
                  className="bg-[#858D9D]"
                  variant="secondary"
                  icon={Images.close_icon}
                  type="reset"
                >
                  Cancel
                </Button>
              </Link>
              <Button
                variant="primary"
                icon={Images.add_icon}
                type="submit"
                disabled={isUpdating}
                className={`${
                  isLoading
                    ? "bg-blue-400 cursor-not-allowed"
                    : "bg-[#1366D9] text-white hover:bg-blue-700"
                }`}
              >
                {isUpdating ? "Updating..." : "Update Class"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditClass;
