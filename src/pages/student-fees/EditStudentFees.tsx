import { Link, useNavigate, useParams } from "react-router-dom";
import { Images } from "../../assets";
import Button from "../../components/ui/Button";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import type React from "react";
import { toast } from "react-toastify";
import { useEffect, useMemo } from "react";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import {
  useEditStudentFeesMutation,
  useGetSingleStudentFeesQuery,
} from "../../store/student-fees/studentFeesApi";
import { useGetAllStudentQuery } from "../../store/student/studentApi";
import { useGetFeeStructureQuery } from "../../store/fee-structure/feeStructureApi";
import SelectField from "../../components/ui/form/SelectField";

type FormData = {
  studentId: number;
  feeStructureId: number;
};
const schema = yup.object().shape({
  studentId: yup.number().required("StudentId is required."),
  feeStructureId: yup.number().required("feeStructureID is required."),
});

const EditStudentFees: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    control,
    handleSubmit,
    setValue,
    setError,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: "onChange",
  });
  const { data: studentFeesData, isLoading } = useGetSingleStudentFeesQuery(
    Number(id)
  );
  const [editUser, { isLoading: isUpdating }] = useEditStudentFeesMutation();
  const { data: studentData } = useGetAllStudentQuery({ page: 1 });
  const { data: feesStructureData } = useGetFeeStructureQuery({ page: 1 });

  const feeStructureOptions = useMemo(() => {
    return (
      feesStructureData?.data?.items?.map((cls) => ({
        label: cls.className,
        value: Number(cls.id),
      })) || []
    );
  }, [feesStructureData]);

  const studentOptions = useMemo(() => {
    return (
      studentData?.data?.items.map((user: any) => ({
        label: `${user.firstName} ${user.lastName} `,
        value: Number(user.studentId),
      })) || []      
    );
  }, [studentData]);

  useEffect(() => {
    if (studentFeesData?.data) {
      setValue("studentId", Number(studentFeesData?.data?.studentId));
      setValue("feeStructureId", Number(studentFeesData?.data?.feeStructureId));
    }
  }, [studentFeesData]);

  const onSubmit = async (formData: FormData) => {
    try {
      const res = await editUser({ id, ...formData }).unwrap();
      if (res.status === 200) {
        toast.success(res?.message);
        navigate("/student-fee-list");
      } else {
        toast.error(res?.error);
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

  if (isLoading || !studentFeesData?.data) {
    return (
      <div className="flex  items-center justify-center h-screen">
        <LoadingSpinner text="Loading..." size={20} />
      </div>
    );
  }

  return (
    <div className="px-6 pt-6 h-screen bg-[#F9F9FC]">
      <div>
        <h1 className="text-[24px] font-[500] text-[#333843]">
          Edit Student Fee
        </h1>
        <div className="breadcrumb flex gap-2">
          <Link
            to="/dashboard"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Dashboard
          </Link>
          <img src={Images.right_arrow} alt="right arrow" />
          <Link
            to="/student-list"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Student List
          </Link>
          <img src={Images.right_arrow} alt="right arrow" />
          <Link to="#" className="text-[14px] text-[#5C59E8] font-[500]">
            Edit Student
          </Link>
        </div>
      </div>
      <div className="mt-6 ">
        <div className="px-6 py-6 bg-white">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-[14px] w-full">
              <label className="font-medium text-2xl">Student Details</label>
            </div>
            <div className="flex gap-[14px]">
              {/* Student Id */}
              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.studentId ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    Student ID*
                  </label>
                  <Controller
                    name="studentId"
                    control={control}
                    render={({ field }) => (
                      <SelectField
                        options={studentOptions}
                        placeholder="Select Student Id"
                        value={
                          studentOptions.find(
                            (opt: any) => opt.value === field.value
                          ) || null
                        }
                        onChange={(selected) => field.onChange(selected?.value)}
                      />
                    )}
                  />
                  {errors.studentId && (
                    <p className="text-red-500 text-sm">
                      {errors.studentId.message}
                    </p>
                  )}
                </div>
              </div>

              {/* FeeStructure Id */}
              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.feeStructureId ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    Fee Structure ID*
                  </label>
                  <Controller
                    name="feeStructureId"
                    control={control}
                    render={({ field }) => (
                      <SelectField
                        options={feeStructureOptions}
                        placeholder="Select Fee Structure"
                        value={
                          feeStructureOptions.find(
                            (opt) => opt.value === field.value
                          ) || null
                        }
                        onChange={(selected) => field.onChange(selected?.value)}
                      />
                    )}
                  />
                  {errors.feeStructureId && (
                    <p className="text-red-500 text-sm">
                      {errors.feeStructureId.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end items-center mt-[29px] gap-[14px]">
              <Link to="/student-fee-list">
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
                disabled={isLoading}
                className={`${
                  isLoading
                    ? "bg-blue-400 cursor-not-allowed"
                    : "bg-[#1366D9] text-white hover:bg-blue-700"
                }`}
              >
                {isUpdating ? "Upadating..." : "Update Student"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditStudentFees;
