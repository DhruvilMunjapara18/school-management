import { Link, useNavigate } from "react-router-dom";
import { Images } from "../../assets";
import InputField from "../../components/ui/form/InputField";
import Button from "../../components/ui/Button";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import type React from "react";
import { toast } from "react-toastify";
import { useAddSubjectMutation } from "../../store/subject/subjectApi";

type FormData = {
  name: string;
  code: string;
};
const schema = yup.object().shape({
  name: yup
    .string()
    .required("Subject name is required.")
    .matches(/^[^@#%]+$/, "Special characters like @, #, % are not allowed."),

  code: yup.string().required("Code is required."),
});

const AddSubject: React.FC = () => {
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
  const [addSubject, { isLoading }] = useAddSubjectMutation();

  const onSubmit = async (data: FormData) => {
    try {
      const res = await addSubject({
        name: data.name,
        code: data.code,
      }).unwrap();
      if (res.status === 201) {
        toast.success(res?.message);
        navigate("/subject-list");
      } else {
        toast.error(res?.error);
      }
    } catch (error: any) {
       const apiErrors = error?.data?.data?.errors || {};
      (Object.keys(apiErrors) as (keyof FormData)[]).forEach((field) => {
        setError(field, { message: apiErrors[field]?.[0] });
      });

      toast.error(
        error?.data?.data?.errors?.name[0] ??
          error?.data?.message ??
          "Something went wrong"
      );
    }
  };

  return (
    <div className="px-6 pt-6  h-full bg-[#F9F9FC]">
      <div>
        <h1 className="text-[24px] font-[500] text-[#333843]">Add Subject</h1>
        <div className="breadcrumb flex gap-2">
          <Link
            to="/dashboard"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Dashboard
          </Link>
          <img src={Images.right_arrow} alt="right arrow" />
          <Link
            to="/subject-list"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Subject List
          </Link>
          <img src={Images.right_arrow} alt="right arrow" />
          <Link
            to="/subject-list/add-subject"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Add Subject
          </Link>
        </div>
      </div>
      <div className="mt-6 ">
        <div className="px-6 py-6 bg-white">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-[14px] w-full">
              <label className="font-medium text-2xl">Subject Details</label>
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
                    Subject Name*
                  </label>
                  <InputField
                    {...register("name")}
                    type="text"
                    placeholder="Enter subject name"
                    name="name"
                    onBlur={(e) => {
                      e.target.value = e.target.value.trim();
                    }}
                  />

                  {errors.name && (
                    <p className="text-red-500 text-sm">
                      {errors.name.message}
                    </p>
                  )}
                </div>
              </div>

              {/* code */}
              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.name ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    Code*
                  </label>
                  <InputField
                    {...register("code")}
                    type="text"
                    placeholder="Enter code"
                    name="code"
                    onBlur={(e) => {
                      e.target.value = e.target.value.trim();
                    }}
                  />
                  {errors.code && (
                    <p className="text-red-500 text-sm">
                      {errors.code.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end items-center mt-[29px] gap-[14px]">
              <Link to="/subject-list">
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
                {isLoading ? "Submitting..." : "Add Subject"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddSubject;
