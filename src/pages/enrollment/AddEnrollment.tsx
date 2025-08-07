import React, { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Images } from "../../assets";
import Button from "../../components/ui/Button";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import SelectField from "../../components/ui/form/SelectField";
import { useAddEnrollmentMutation } from "../../store/enrollment/enrollmentApi";
import { useGetClassListQuery } from "../../store/class/classApi";
import { useGetAllStudentQuery } from "../../store/student/studentApi";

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

type FormData = {
  studentId: number;
  classId: number;
  academicYear: string;
};

const schema = yup.object().shape({
  studentId: yup.number().required("Student is required"),
  classId: yup.number().required("Class is required"),
  academicYear: yup.string().required("Academic year is required"),
});

const AddEnrollment: React.FC = () => {
  const navigate = useNavigate();
  const { data: userData } = useGetAllStudentQuery({ page: 1 });
  const {data: classData} = useGetClassListQuery({page:1})
  const [addEnrollment, { isLoading }] = useAddEnrollmentMutation();

  const classOptions = useMemo(() => {
    return (
      classData?.data?.items?.map((cls: any) => ({
        label: cls.name,
        value: Number(cls.id),
      })) || []
    );
  }, [classData?.data?.items]);

  const studentOptions = useMemo(() => {
    return (
      userData?.data?.items
        .map((user: any) => ({
          label: `${user.firstName} ${user.lastName}`,
          value: Number(user.studentId),
        })) || []
    );
  }, [userData?.data?.items]);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  const onSubmit = async (data: FormData) => {
    try {
      const res = await addEnrollment(data).unwrap();
      if (res.status === 201) {
        toast.success(res.message || "Enrollment created successfully");
        navigate("/enrollment-list");
      } else {
        toast.error(res.error || "Failed to create enrollment");
      }
    } catch (error: any) {
      toast.error(
        error?.data?.message ?? "Something went wrong while adding enrollment"
      );
    }
  };

  return (
    <div className="px-6 h-full pt-6 bg-[#F9F9FC]">
      <div>
        <h1 className="text-[24px] font-[500] text-[#333843]">
          Add Enrollment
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
            to="/enrollment-list"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Enrollment List
          </Link>
          <img src={Images.right_arrow} alt="arrow" />
          <span className="text-[14px] text-[#5C59E8] font-[500]">
            Add Enrollment
          </span>
        </div>
      </div>

      <div className="mt-6">
        <div className="px-6 py-6 bg-white">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-[14px] w-full">
              <label className="font-medium text-2xl">Enrollment Details</label>
            </div>

            <div className="flex gap-[14px]">
              {/* student Select */}
              <div className="w-1/3">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.studentId ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    Student *
                  </label>
                  <Controller
                    name="studentId"
                    control={control}
                    render={({ field }) => (
                      <SelectField
                        options={studentOptions}
                        placeholder="Select Student"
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

              {/* class Id */}
              <div className="w-1/3">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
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

              {/* Academic Year */}
              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.academicYear ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    Academic Year *
                  </label>
                  <Controller
                    name="academicYear"
                    control={control}
                    render={({ field }) => (
                      <SelectField
                        options={academicYears}
                        placeholder="Select Year"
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

            {/* Action Buttons */}
            <div className="flex justify-end items-center mt-[29px] gap-[14px]">
              <Link to="/teacher-subject-list">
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
                {isLoading ? "Submitting..." : "Add Enrollment"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddEnrollment;
