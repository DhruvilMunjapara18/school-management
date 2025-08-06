import { Link, useNavigate } from "react-router-dom";
import { Images } from "../../assets";
import InputField from "../../components/ui/form/InputField";
import Button from "../../components/ui/Button";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import type React from "react";
import { toast } from "react-toastify";
import RadioButton from "../../components/ui/form/RadioButton";
import { useAddStudentMutation } from "../../store/student/studentApi";
import TextareaField from "../../components/ui/form/TextAreaField";

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  gender: string;
  dob: string;
  phoneNumber: string;
  admissionNo: string;
  address: string;
  parentName: string;
};
const schema = yup.object().shape({
  firstName: yup
    .string()
    .trim()
    .required("First name is required.")
    .matches(/^[A-Za-z\s]+$/, "Last name must contain only letters and spaces"),
  lastName: yup.string().trim().required("Last name is required."),
  email: yup
    .string()
    .trim()
    .required("Email is required")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+\.[a-z]{2,3}$/,
      "Invalid email format"
    ),
  password: yup
    .string()
    .trim()
    .required("Password is required")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^(){}[\]\\/|~`<>.,;:'\"+\-=_]).{8,}$/,
      "Must contain 8 characters, 1 uppercase, 1 lowercase, 1 number, and 1 special character"
    ),
  gender: yup.string().trim().required("Gender is required."),
  dob: yup.string().required("DOB is required."),
  phoneNumber: yup
    .string()
    .required("Phone number is required.")
    .matches(/^[0-9]{10}$/, "Phone number must be exactly 10 digits."),
  admissionNo: yup.string().required("AdmissionNo is required"),
  address: yup.string().required("Address  is required"),
  parentName: yup.string().required("ParentsName is required"),
});

const genderOptions = [
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
  { label: "Other", value: "other" },
];
const AddStudent: React.FC = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: "onChange",
  });
  const [addStudent, { isLoading }] = useAddStudentMutation();

  const onSubmit = async (data: FormData) => {
    console.log("Form Data:", data);
    try {
      const res = await addStudent(data).unwrap();
      console.log(res);
      if (res.status === 201) {
        toast.success(res?.message);
        navigate("/student-list");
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
      setError("email", {
        message: error?.data?.data?.errors?.email[0],
      });
      setError("password", {
        message: error?.data?.data?.errors?.password[0],
      });
      setError("dob", {
        message: error?.data?.data?.errors?.dob[0],
      });

      console.error(error);
      toast.error(
        error?.data?.data?.errors?.name[0] ??
          error?.data?.message ??
          "Something went wrong"
      );
    }
  };

  return (
    <div className="px-6 pt-6 h-screen bg-[#F9F9FC]">
      <div>
        <h1 className="text-[24px] font-[500] text-[#333843]">Add Student</h1>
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
          <Link
            to="/add-student"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Add Student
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

            <div className="flex gap-[14px]">
              <div className="w-1/2">
                <div className="pb-[14px]">
                  {/* email */}
                  <label
                    className={`pb-1 font-medium ${
                      errors.email ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    Email*
                  </label>
                  <InputField
                    {...register("email")}
                    type="text"
                    placeholder="Enter email"
                    name="email"
                    onBlur={(e) => {
                      e.target.value = e.target.value.trim();
                    }}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>
              {/* password */}
              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.password ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    Password*
                  </label>
                  <InputField
                    {...register("password")}
                    type="password"
                    placeholder="Enter password"
                    name="password"
                    onBlur={(e) => {
                      e.target.value = e.target.value.trim();
                    }}
                  />
                  {errors.password && (
                    <p className="text-red-500 text-sm">
                      {errors.password.message}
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
                    type="number"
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

            {/* addmission */}
            <div className="flex gap-[14px]">
              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.admissionNo ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    AddmissionNo*
                  </label>
                  <InputField
                    {...register("admissionNo")}
                    type="tel"
                    placeholder="Enter addmissionNo"
                  />
                  {errors.admissionNo && (
                    <p className="text-red-500 text-sm">
                      {errors.admissionNo.message}
                    </p>
                  )}
                </div>
              </div>
              {/* parentName*/}
              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.parentName ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    ParentName*
                  </label>
                  <InputField
                    {...register("parentName")}
                    type="text"
                    placeholder="Enter parentName"
                    name="parentName"
                    onBlur={(e) => {
                      e.target.value = e.target.value.trim();
                    }}
                  />
                  {errors.parentName && (
                    <p className="text-red-500 text-sm">
                      {errors.parentName.message}
                    </p>
                  )}
                </div>
              </div>
            </div>
            {/* address */}
            <div className="flex gap-[14px]">
              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.address ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    Address*
                  </label>
                  <TextareaField
                    {...register("address")}
                    placeholder="Enter address..."
                    name="address"
                    cols={5}
                  />
                  {errors.address && (
                    <p className="text-red-500 text-sm">
                      {errors.address.message}
                    </p>
                  )}
                </div>
              </div>
              {/* gender */}
              <div className="w-1/2 mt-2">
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
              <Link to="/student-list">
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
                disabled={!isValid || isLoading}
                className={`text-white ${
                  !isValid || isLoading
                    ? "bg-blue-400 cursor-not-allowed"
                    : "bg-[#1366D9] hover:bg-blue-700"
                }`}
              >
                {isLoading ? "Submitting..." : "Add Student"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddStudent;
