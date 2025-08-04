import { Link, useNavigate, useParams } from "react-router-dom";
import { Images } from "../../assets";
import InputField from "../../components/ui/form/InputField";
import Button from "../../components/ui/Button";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import type React from "react";
import { toast } from "react-toastify";
import RadioButton from "../../components/ui/form/RadioButton";
import {
  useEditUserMutation,
  useGetSingleUserQuery,
} from "../../store/user/userApi";
import { useEffect } from "react";

type FormData = {
  firstName: string;
  lastName: string;
  gender: string;
  dob: string;
  phoneNumber: string;
};
const schema = yup.object().shape({
  firstName: yup
    .string()
    .trim()
    .required("First name is required.")
    .matches(/^[A-Za-z\s]+$/, "Last name must contain only letters and spaces"),
  lastName: yup.string().trim().required("Last name is required."),
 
  gender: yup.string().trim().required("Gender is required."),
  dob: yup.string().required("DOB is required."),
 phoneNumber: yup
  .string()
  .required("Phone number is required.")
  .matches(/^[0-9]{10}$/, "Phone number must be exactly 10 digits."),
});

const genderOptions = [
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
  { label: "Other", value: "other" },
];
const EditTeacher: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: "onChange",
  });
  const { data: teacherData, isLoading } = useGetSingleUserQuery(String(id));
  const [editUser, { isLoading: isUpdating }] = useEditUserMutation();

  useEffect(() => {
    if (teacherData?.data) {
      setValue("firstName", teacherData?.data?.firstName);
      setValue("lastName", teacherData?.data?.lastName);
      setValue("gender", teacherData?.data?.gender);
      setValue("dob", teacherData?.data?.dob);
      setValue("phoneNumber", teacherData?.data?.phoneNumber);
    }
  }, [teacherData, setValue]);

  const onSubmit = async (formData: FormData) => {
    try {
      const res = await editUser({ id, ...formData }).unwrap();
      console.log(res);
      if (res.status === 200) {
        toast.success(res?.message);
        navigate("/teacherlist");
      } else {
        toast.error(res?.error);
      }
    } catch (error: any) {
      setError("phoneNumber", {
        message: error?.data?.data?.errors?.phoneNumber[0],
      });

      setError("firstName", {
        message: error?.data?.data?.errors?.firstName[0],
      });
      setError("lastName", {
        message: error?.data?.data?.errors?.lastName[0],
      });

      setError("dob", {
        message: error?.data?.data?.errors?.dob[0],
      });

      setError("gender", {
        message: error?.data?.data?.errors?.gender[0],
      });

      console.error(error);
      toast.error(
        error?.data?.data?.errors?.name[0] ??
          error?.data?.message ??
          "Something went wrong"
      );
    }
  };

   if (isLoading || !teacherData?.data) {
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
        <h1 className="text-[24px] font-[500] text-[#333843]">Edit Teacher</h1>
        <div className="breadcrumb flex gap-2">
          <Link
            to="/dashboard"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Dashboard
          </Link>
          <img src={Images.right_arrow} alt="right arrow" />
          <Link
            to="/addsubject"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Teacher List
          </Link>
          <img src={Images.right_arrow} alt="right arrow" />
          <Link
            to="/addsubject"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Edit Teacher
          </Link>
        </div>
      </div>
      <div className="mt-6 ">
        <div className="px-6 py-6 bg-white">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-[14px] w-full">
              <label className="font-medium text-2xl">Teacher Details</label>
            </div>
            <div className="flex gap-[14px]">
              {/* first name */}
              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.firstName ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    First Name*
                  </label>
                  <InputField
                    {...register("firstName")}
                    type="text"
                    placeholder="Enter firstname"
                    name="firstName"
                    onBlur={(e) => {
                      e.target.value = e.target.value.trim();
                    }}
                  />

                  {errors.firstName && (
                    <p className="text-red-500 text-sm">
                      {errors.firstName.message}
                    </p>
                  )}
                </div>
              </div>

              {/* last name */}
              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.lastName ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    Last Name*
                  </label>
                  <InputField
                    {...register("lastName")}
                    type="text"
                    placeholder="Enter lastname"
                    name="lastName"
                    onBlur={(e) => {
                      e.target.value = e.target.value.trim();
                    }}
                  />
                  {errors.lastName && (
                    <p className="text-red-500 text-sm">
                      {errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* phone number */}
            <div className="flex gap-[14px]">
              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.phoneNumber ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    PhoneNumber*
                  </label>
                  <InputField
                    {...register("phoneNumber")}
                    type="tel"
                    placeholder="Enter phone number"
                  />
                  {errors.phoneNumber && (
                    <p className="text-red-500 text-sm">
                      {errors.phoneNumber.message}
                    </p>
                  )}
                </div>
              </div>
              {/* DOB */}
              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.dob ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    DOB*
                  </label>
                  <InputField
                    {...register("dob")}
                    type="date"
                    placeholder="Enter dob"
                    name="dob"
                    onBlur={(e) => {
                      e.target.value = e.target.value.trim();
                    }}
                  />
                  {errors.dob && (
                    <p className="text-red-500 text-sm">{errors.dob.message}</p>
                  )}
                </div>
              </div>
            </div>
            {/* gender */}
            <div className="flex">
              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.gender ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    Gender*
                  </label>
                  <div className="flex gap-6 mt-2">
                    {genderOptions.map((option) => (
                      <RadioButton
                        key={option.value}
                        label={option.label}
                        value={option.value}
                        {...register("gender")}
                      />
                    ))}
                  </div>
                  {errors.gender && (
                    <p className="text-red-500 text-sm">
                      {errors.gender.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end items-center mt-[29px] gap-[14px]">
              <Link to="/teacherlist">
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
                {isUpdating ? "Upadating..." : "Updater Teacher"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditTeacher;
