import React, { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Images } from "../../assets";
import Button from "../../components/ui/Button";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import SelectField from "../../components/ui/form/SelectField";
import { useGetClassListQuery } from "../../store/class/classApi";
import { useAddFeeStructureMutation } from "../../store/fee-structure/feeStructureApi";
import InputField from "../../components/ui/form/InputField";

type FormData = {
  classId: number;
  amount: number;
  description: string;
};

const schema = yup.object().shape({
  classId: yup.number().required("Class is required"),
  amount: yup.number().required("Amount is required"),
  description: yup.string().required("Description  is required"),
});

const AddFeeStructure: React.FC = () => {
  const navigate = useNavigate();
  const { data: classData } = useGetClassListQuery({ page: 1 });
  const [addFeeStructure, { isLoading }] = useAddFeeStructureMutation();

  const classOptions = useMemo(() => {
    return (
      classData?.data?.items?.map((cls: any) => ({
        label: cls.name,
        value: Number(cls.id),
      })) || []
    );
  }, [classData?.data?.items]);

  const {
    control,
    register,
    handleSubmit,
    setError,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  const onSubmit = async (data: FormData) => {
    try {
      const res = await addFeeStructure(data).unwrap();
      if (res.status === 201) {
        toast.success(res.message || "FeeStructure created successfully");
        navigate("/fee-structure-list");
      } else {
        toast.error(res.error || "Failed to create feestructure");
      }
    } catch (error: any) {
       const apiErrors = error?.data?.data?.errors || {};
      (Object.keys(apiErrors) as (keyof FormData)[]).forEach((field) => {
        setError(field, { message: apiErrors[field]?.[0] });
      });

      toast.error(
        error?.data?.message ?? "Something went wrong while adding enrollment"
      );
    }
  };

  return (
    <div className="px-6 h-full pt-6 bg-[#F9F9FC]">
      <div>
        <h1 className="text-[24px] font-[500] text-[#333843]">Add Fee</h1>
        <div className="breadcrumb flex gap-2">
          <Link
            to="/dashboard"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Dashboard
          </Link>
          <img src={Images.right_arrow} alt="arrow" />
          <Link
            to="/fee-structure-list"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Fee Structure List
          </Link>
          <img src={Images.right_arrow} alt="arrow" />
          <span className="text-[14px] text-[#5C59E8] font-[500]">Add Fee</span>
        </div>
      </div>

      <div className="mt-6">
        <div className="px-6 py-6 bg-white">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-[14px] w-full">
              <label className="font-medium text-2xl">Fee Details</label>
            </div>

            <div className="flex gap-[14px]">
              <div className="w-1/3">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.classId ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    ClassID *
                  </label>
                  <Controller
                    name="classId"
                    control={control}
                    render={({ field }) => (
                      <SelectField
                        options={classOptions}
                        placeholder="Select Class"
                        value={
                          classOptions.find(
                            (opt) => opt.value === field.value
                          ) || null
                        }
                        onChange={(selected) => field.onChange(selected?.value)}
                      />
                    )}
                  />
                  {errors.classId && (
                    <p className="text-red-500 text-sm">
                      {errors.classId.message}
                    </p>
                  )}
                </div>
              </div>

              {/* amount */}
              <div className="w-1/3">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.amount ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    Amount*
                  </label>
                  <InputField
                    {...register("amount")}
                    type="number"
                    placeholder="Enter amount"
                    name="amount"
                    onBlur={(e) => {
                      e.target.value = e.target.value.trim();
                    }}
                  />

                  {errors.amount && (
                    <p className="text-red-500 text-sm">
                      {errors.amount.message}
                    </p>
                  )}
                </div>
              </div>

              {/* description */}
              <div className="w-1/3">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.description ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    Description*
                  </label>
                  <InputField
                    {...register("description")}
                    type="text"
                    placeholder="Enter description"
                    name="description"
                    onBlur={(e) => {
                      e.target.value = e.target.value.trim();
                    }}
                  />

                  {errors.description && (
                    <p className="text-red-500 text-sm">
                      {errors.description.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end items-center mt-[29px] gap-[14px]">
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
                disabled={isLoading}
                className={`text-white ${
                  !isValid || isLoading
                    ? "bg-blue-400 cursor-not-allowed"
                    : "bg-[#1366D9] hover:bg-blue-700"
                }`}
              >
                {isLoading ? "Submitting..." : "Add Fee"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddFeeStructure;
