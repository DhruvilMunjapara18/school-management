import { Link, useNavigate, useParams } from "react-router-dom";
import { Images } from "../../assets";
import InputField from "../../components/ui/form/InputField";
import SelectField from "../../components/ui/form/SelectField";
import Button from "../../components/ui/Button";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import React, { useEffect, useMemo } from "react";
import { toast } from "react-toastify";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import {
  useEditFeeStructureMutation,
  useGetSingleFeeStructureQuery,
} from "../../store/fee-structure/feeStructureApi";
import { useGetClassListQuery } from "../../store/class/classApi";

interface FormData {
  classId: number;
  amount: number;
  description: string;
}

const schema = yup.object().shape({
  classId: yup.number().required("Class is required"),
  amount: yup.number().required("Amount is required"),
  description: yup.string().required("Description is required"),
});

const EditFeeStructure: React.FC = () => {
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

  const { data: classData } = useGetClassListQuery({ page: 1 });
  const { data: feeData, isLoading } = useGetSingleFeeStructureQuery(
    Number(id)
  );
  const [editFee, { isLoading: isUpdating }] = useEditFeeStructureMutation();

  const classOptions = useMemo(() => {
    return (
      classData?.data?.items?.map((cls: any) => ({
        label: cls.name,
        value: Number(cls.id),

      })) || []

    );
  }, [classData]);
  

  useEffect(() => {
    if (feeData?.data) {
      setValue("classId", Number(feeData.data?.classId));
      setValue("amount", feeData?.data?.amount);
      setValue("description", feeData.data?.description);
    }
  }, [feeData, setValue]);

  const onSubmit = async (formData: FormData) => {
    try {
      const res = await editFee({
        id: id || "",
        classId: formData.classId,
        amount: formData.amount,
        description: formData.description,
      }).unwrap();

      if (res.status === 200) {
        toast.success("Fee Structure updated successfully");
        navigate("/fee-structure-list");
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

  if (isLoading || !feeData?.data) {
    return (
      <div className="flex items-center justify-center h-screen">
        <LoadingSpinner text="Loading..." size={20} />
      </div>
    );
  }

  return (
    <div className="px-6 pt-6 h-screen bg-[#F9F9FC]">
      <h1 className="text-2xl font-medium text-[#333843]">
        Edit Fee Structure
      </h1>
      <div className="breadcrumb flex gap-2 mt-1 text-sm text-[#5C59E8] font-medium">
        <Link to="/dashboard">Dashboard</Link>
        <img src={Images.right_arrow} alt="→" />
        <Link to="/fee-structure-list">Class List</Link>
        <img src={Images.right_arrow} alt="→" />
        <span>Edit Fee Structure</span>
      </div>

      <div className="mt-6">
        <div className="px-6 py-6 bg-white rounded-md shadow-sm">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-4">
              <label className="font-medium text-lg">Class Details</label>
            </div>

            <div className="flex gap-4">
              {/* Class ID */}
              <div className="w-1/3">
                <label
                  className={`block mb-1 font-medium ${
                    errors.classId ? "text-red-500" : "text-[#4D5464]"
                  }`}
                >
                  Class *
                </label>
                <Controller
                  name="classId"
                  control={control}
                  render={({ field }) => (
                    <SelectField
                      options={classOptions}
                      placeholder="Select Class"
                      value={
                        classOptions.find((opt) => opt.value === field.value) ||
                        null
                      }
                      onChange={(selected) => field.onChange(selected?.value)}
                    />
                  )}
                />
                {errors.classId && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.classId.message}
                  </p>
                )}
              </div>

              {/* Amount */}
              <div className="w-1/3">
                <label
                  className={`block mb-1 font-medium ${
                    errors.amount ? "text-red-500" : "text-[#4D5464]"
                  }`}
                >
                  Amount *
                </label>
                <InputField
                  {...register("amount")}
                  type="number"
                  placeholder="Enter amount"
                />
                {errors.amount && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.amount.message}
                  </p>
                )}
              </div>

              {/* Description */}
              <div className="w-1/3">
                <label
                  className={`block mb-1 font-medium ${
                    errors.description ? "text-red-500" : "text-[#4D5464]"
                  }`}
                >
                  Description *
                </label>
                <InputField
                  {...register("description")}
                  type="text"
                  placeholder="Enter description"
                />
                {errors.description && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.description.message}
                  </p>
                )}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end mt-6 gap-4">
              <Link to="/fee-structure-list">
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
                className={
                  isUpdating
                    ? "bg-blue-400 cursor-not-allowed"
                    : "bg-[#1366D9] hover:bg-blue-700 text-white"
                }
              >
                {isUpdating ? "Updating..." : "Update Fee Structure"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditFeeStructure;
