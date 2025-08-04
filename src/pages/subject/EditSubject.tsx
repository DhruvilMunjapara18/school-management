import { Link, useNavigate, useParams } from "react-router-dom";
import { Images } from "../../assets";
import InputField from "../../components/ui/form/InputField";
import Button from "../../components/ui/Button";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import type React from "react";
import { toast } from "react-toastify";
import { useEffect } from "react";
import {
  useEditSubjectMutation,
  useGetSingleSubjectQuery,
} from "../../store/subject/subjectApi";

interface FormData {
  name: string;
  code: string;
}
const schema = yup.object().shape({
  name: yup.string().required("Class Name is required"),
  code: yup.string().required("code is required"),
});

const EditSubject: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: "onChange",
  });
  const { data: subjectData, isLoading } = useGetSingleSubjectQuery(String(id));
  const [editSubject, { isLoading: isUpdating }] = useEditSubjectMutation();

  useEffect(() => {
    if (subjectData?.data) {
      setValue("name", subjectData?.data?.name);
      setValue("code", subjectData?.data?.code);
    }
  }, [subjectData, setValue]);

  const onSubmit = async (formData: FormData) => {
    try {
      const res = await editSubject({
        id: id || "",
        name: formData?.name,
        code: formData?.code,
      }).unwrap();
      if (res.status === 200) {
        console.log("data", res);
        toast.success("Subjected updated successfully");
        navigate("/subjectlist");
      }
    } catch (error: any) {
      console.error(error);
      toast.error(
        error?.data?.data?.errors?.name[0] ??
          error?.data?.message ??
          "Failed to update subject"
      );
    }
  };

   if (isLoading || !subjectData?.data) {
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
        <h1 className="text-[24px] font-[500] text-[#333843]">Edit Subject</h1>
        <div className="breadcrumb flex gap-2">
          <Link
            to="/dashboard"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Dashboard
          </Link>
          <img src={Images.right_arrow} alt="right arrow" />
          <Link
            to="/subjectlist"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Subject List
          </Link>
          <img src={Images.right_arrow} alt="right arrow" />
          <Link
            to={`/subject/${id}`}
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Edit Subject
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

              {/* code */}
              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.name ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    Academic Year*
                  </label>
                  <InputField
                    {...register("code")}
                    type="text"
                    placeholder="Enter class name"
                    name="code"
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
              <Link to="/classlist">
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
                {isUpdating ? "Updating..." : "Update Subject"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditSubject;
