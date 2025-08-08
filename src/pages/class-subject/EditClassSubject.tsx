import React, { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Images } from "../../assets";
import Button from "../../components/ui/Button";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import SelectField from "../../components/ui/form/SelectField";
import { useGetClassListQuery } from "../../store/class/classApi";
import {
  useEditClassSubjectMutation,
  useGetSingleClassSubjectQuery,
} from "../../store/class-subject/classSubjectApi";
import { useGetSubjectListQuery } from "../../store/subject/subjectApi";
import LoadingSpinner from "../../components/ui/LoadingSpinner";

type FormData = {
  classId: number;
  subjectId: number;
};

const schema = yup.object().shape({
  classId: yup.number().required("Class is required"),
  subjectId: yup.number().required("Subject is required"),
});

const EditClassSubject: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: subjectData } = useGetSubjectListQuery({ page: 1 });
  const { data: classData } = useGetClassListQuery({ page: 1 });
  const { data: classSubjectData, isLoading } = useGetSingleClassSubjectQuery(
   Number(id)
  );

  const [editClassSubject, { isLoading: isUpdating }] =
    useEditClassSubjectMutation();

  const classOptions =
    classData?.data?.items?.map((cls: any) => ({
      label: cls.name,
      value: cls.id,
    })) || [];

  const subjectOptions =
    subjectData?.data?.items?.map((subject: any) => ({
      label: `${subject.name} `,
      value: subject.id,
    })) || [];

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

  useEffect(() => {
    if (classSubjectData?.data) {
      setValue("classId", classSubjectData.data.classId);
      setValue("subjectId", classSubjectData.data.subjectId);
    }
  }, [classSubjectData]);

  const onSubmit = async (data: FormData) => {
    try {
      const res = await editClassSubject({
        id: id || "",
        classId: data.classId,
        subjectId: data.subjectId,
      }).unwrap();
      if (res.status === 200) {
        toast.success(res?.message);
        navigate("/class-subject-list");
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
  if (isLoading || !classSubjectData?.data) {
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
          Edit Class Subject
        </h1>
        <div className="breadcrumb flex gap-2">
          <Link
            to="/dashboard"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Dashboard
          </Link>
          <img src={Images.right_arrow} alt="arrow" />
          <Link
            to="/class-subject-list"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Class Subject List
          </Link>
          <img src={Images.right_arrow} alt="arrow" />
          <span className="text-[14px] text-[#5C59E8] font-[500]">
            Edit Class Subject
          </span>
        </div>
      </div>

      <div className="mt-6">
        <div className="px-6 py-6 bg-white">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-[14px] w-full">
              <label className="font-medium text-2xl">
                Class Subject Details
              </label>
            </div>

            <div className="flex gap-[14px]">
              {/* Class ID Select */}
              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.classId ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    Class ID*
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

              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.subjectId ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    Subject ID*
                  </label>
                  <Controller
                    name="subjectId"
                    control={control}
                    render={({ field }) => (
                      <SelectField
                        options={subjectOptions}
                        placeholder="Select Teacher"
                        value={
                          subjectOptions.find(
                            (opt) => opt.value === field.value
                          ) || null
                        }
                        onChange={(selected) => field.onChange(selected?.value)}
                      />
                    )}
                  />
                  {errors.subjectId && (
                    <p className="text-red-500 text-sm">
                      {errors.subjectId.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end items-center mt-[29px] gap-[14px]">
              <Link to="/class-subject-list">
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
                  isUpdating
                    ? "bg-blue-400 cursor-not-allowed"
                    : "bg-[#1366D9] text-white hover:bg-blue-700"
                }`}
              >
                {isUpdating ? "Updating..." : "Update Class Subject"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditClassSubject;
