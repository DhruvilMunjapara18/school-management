import React, { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Images } from "../../assets";
import Button from "../../components/ui/Button";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import SelectField from "../../components/ui/form/SelectField";
import { useGetUserQuery } from "../../store/user/userApi";
import { useGetClassListQuery } from "../../store/class/classApi";
import {
  useEditClassTeacherMutation,
  useGetSingleClassTeacherQuery,
} from "../../store/class-teacher/classTeacherApi";
import LoadingSpinner from "../../components/ui/LoadingSpinner";

type FormData = {
  classId: number;
  userId: number;
};

const schema = yup.object().shape({
  classId: yup.number().required("Class is required"),
  userId: yup.number().required("Teacher is required"),
});

const EditClassTeacher: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: userData } = useGetUserQuery({ page: 1 });
  const { data: classData } = useGetClassListQuery({ page: 1 });
  const { data: classTeacherData, isLoading } = useGetSingleClassTeacherQuery(
    Number(id)
  );

  const [editClassTeacher, { isLoading: isUpdating }] =
    useEditClassTeacherMutation();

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
    if (classTeacherData?.data) {
      setValue("classId", Number(classTeacherData.data?.classId));
      setValue("userId", Number(classTeacherData.data?.userId));
    }
  }, [classTeacherData]);

  const classOptions =
    classData?.data?.items?.map((cls: any) => ({
      label: cls.name,
      value: Number(cls.id),
    })) || [];

  const teacherOptions =
    userData?.data?.items
      ?.filter((user: any) => user.role === "teacher")
      ?.map((teacher: any) => ({
        label: `${teacher.firstName} ${teacher.lastName}`,
        value: Number(teacher.id),
      })) || [];

  const onSubmit = async (data: FormData) => {
    try {
      const res = await editClassTeacher({
        id: id || "",
        classId: data.classId,
        userId: data.userId,
      }).unwrap();

      if (res.status === 200) {
        toast.success(res?.message);
        navigate("/class-teacher-list");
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

  if (isLoading || !classTeacherData?.data) {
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
          Edit Class Teacher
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
            to="/class-teacher-list"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Class Teacher List
          </Link>
          <img src={Images.right_arrow} alt="arrow" />
          <span className="text-[14px] text-[#5C59E8] font-[500]">
            Edit Class Teacher
          </span>
        </div>
      </div>

      <div className="mt-6">
        <div className="px-6 py-6 bg-white">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-[14px] w-full">
              <label className="font-medium text-2xl">Teacher Details</label>
            </div>

            <div className="flex gap-[14px]">
              {/* Class Dropdown */}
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

              {/* Teacher Dropdown */}
              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.userId ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    Teacher ID*
                  </label>
                  <Controller
                    name="userId"
                    control={control}
                    render={({ field }) => (
                      <SelectField
                        options={teacherOptions}
                        placeholder="Select Teacher"
                        value={
                          teacherOptions.find(
                            (opt) => opt.value === field.value
                          ) || null
                        }
                        onChange={(selected) => field.onChange(selected?.value)}
                      />
                    )}
                  />
                  {errors.userId && (
                    <p className="text-red-500 text-sm">
                      {errors.userId.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Buttons */}

            <div className="flex justify-end items-center mt-[29px] gap-[14px]">
              <Link to="/class-teacher-list">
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
                {isUpdating ? "Updating..." : "Update Class Teacher"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditClassTeacher;
