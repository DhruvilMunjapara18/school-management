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
import LoadingSpinner from "../../components/ui/LoadingSpinner";

const academicYears = [
  { value: "2025-2026", label: "2026-2021" },
  { value: "2026-2027", label: "2026-2027" },
  { value: "2027-2028", label: "2027 - 2028" },
  { value: "2028-2029", label: "2028 - 2029" },
  { value: "2029-2030", label: "2029 - 2030" },
  { value: "2030-2031", label: "2030 - 2031" },
  { value: "2031-2032", label: "2031 - 2032" },
  { value: "2032-2033", label: "2032 - 2033" },
  { value: "2033-2034", label: "2033 - 2034" },
  { value: "2034-2035", label: "2034 - 2035" },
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
    setError,
    control,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: "onChange",
  });
  const { data: classData, isLoading } = useGetSingleClassQuery(Number(id));
  const [editClass, { isLoading: isUpdating }] = useEditClassMutation();

  const apiYear = classData?.data?.academicYear;
  const academicYearOptions =
    apiYear && !academicYears.some((y) => y.value === apiYear)
      ? [{ value: apiYear, label: apiYear }, ...academicYears]
      : academicYears;

  useEffect(() => {
    if (classData?.data) {
      setValue("name", classData?.data?.name);
      setValue("academicYear", classData?.data?.academicYear);
    }
  }, [classData]);

  const onSubmit = async (formData: FormData) => {
    try {
      const res = await editClass({
        id: id || "",
        name: formData.name,
        academicYear: formData.academicYear,
      }).unwrap();
      if (res.status === 200) {
        toast.success("Class updated successfully");
        navigate("/class-list");
      }
    } catch (error: any) {
      const apiErrors = error?.data?.data?.errors || {};
      (Object.keys(apiErrors) as (keyof FormData)[]).forEach((field) => {
        setError(field, { message: apiErrors[field]?.[0] });
      });

      toast.error(
        error?.data?.message || error?.error || "Something went wrong"
      );
    }
  };

  if (isLoading || !classData?.data) {
    return (
      <div className="flex  items-center justify-center h-screen">
        <LoadingSpinner text="Loading..." size={20} />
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
            to="/class-list"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Class List
          </Link>
          <img src={Images.right_arrow} alt="right arrow" />
          <Link
            to="/add-class"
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
                        options={academicYearOptions}
                        placeholder="Select year"
                        value={
                          academicYearOptions.find(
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
              <Link to="/class-list">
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
