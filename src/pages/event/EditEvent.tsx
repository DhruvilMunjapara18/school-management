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
  useEditEventMutation,
  useGetSingleEventQuery,
} from "../../store/event/eventApi";

type FormData = {
  title: string;
  description: string;
  date: string;
  audience: string;
};
const schema = yup.object().shape({
  title: yup.string().trim().required("title name is required."),

  description: yup.string().trim().required("Description is required."),

  date: yup.string().required("Date is required."),
  audience: yup.string().trim().required("Audience is required."),
});

const EditEvent: React.FC = () => {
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
  const { data: eventData, isLoading } = useGetSingleEventQuery(String(id));
  const [editEvent, { isLoading: isUpdating }] = useEditEventMutation();

  useEffect(() => {
    if (eventData?.data) {
      setValue("title", eventData?.data?.title);
      setValue("description", eventData?.data?.description);
      setValue("date", eventData?.data?.date);
      setValue("audience", eventData?.data?.audience);
    }
  }, [eventData, setValue]);

  const onSubmit = async (formData: FormData) => {
    try {
      const res = await editEvent({ id, ...formData }).unwrap();
      console.log(res);
      if (res.status === 200) {
        toast.success(res?.message);
        navigate("/eventlist");
      } else {
        toast.error(res?.error);
      }
    } catch (error: any) {
      setError("title", {
        message: error?.data?.data?.errors?.title[0],
      });

      setError("description", {
        message: error?.data?.data?.errors?.description[0],
      });
      setError("date", {
        message: error?.data?.data?.errors?.date[0],
      });

      setError("audience", {
        message: error?.data?.data?.errors?.audience[0],
      });

      console.error(error);
      toast.error(
        error?.data?.data?.errors?.name[0] ??
          error?.data?.message ??
          "Something went wrong"
      );
    }
  };

  if (isLoading || !eventData?.data) {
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
        <h1 className="text-[24px] font-[500] text-[#333843]">Edit Event</h1>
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
            Event List
          </Link>
          <img src={Images.right_arrow} alt="right arrow" />
          <Link
            to="/addsubject"
            className="text-[14px] text-[#5C59E8] font-[500]"
          >
            Edit Event
          </Link>
        </div>
      </div>
      <div className="mt-6 ">
        <div className="px-6 py-6 bg-white">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-[14px] w-full">
              <label className="font-medium text-2xl">Event Details</label>
            </div>
            <div className="flex gap-[14px]">
              {/* title */}
              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.title ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    Title*
                  </label>
                  <InputField
                    {...register("title")}
                    type="text"
                    placeholder="Enter title"
                    name="title"
                    onBlur={(e) => {
                      e.target.value = e.target.value.trim();
                    }}
                  />

                  {errors.title && (
                    <p className="text-red-500 text-sm">
                      {errors.title.message}
                    </p>
                  )}
                </div>
              </div>

              {/* description */}
              <div className="w-1/2">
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

            {/* date and audiance */}
            <div className="flex gap-[14px]">
              {/* Date */}
              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.date ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    Date*
                  </label>
                  <InputField
                    {...register("date")}
                    type="date"
                    placeholder="Enter date"
                    name="date"
                    onBlur={(e) => {
                      e.target.value = e.target.value.trim();
                    }}
                  />

                  {errors.date && (
                    <p className="text-red-500 text-sm">
                      {errors.date.message}
                    </p>
                  )}
                </div>
              </div>

              {/* audiance */}
              <div className="w-1/2">
                <div className="pb-[14px]">
                  <label
                    className={`pb-1 font-medium ${
                      errors.audience ? "text-red-500" : "text-[#4D5464]"
                    }`}
                  >
                    Audience*
                  </label>
                  <InputField
                    {...register("audience")}
                    type="text"
                    placeholder="Enter audience"
                    name="audience"
                    onBlur={(e) => {
                      e.target.value = e.target.value.trim();
                    }}
                  />
                  {errors.audience && (
                    <p className="text-red-500 text-sm">
                      {errors.audience.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end items-center mt-[29px] gap-[14px]">
              <Link to="/eventlist">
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

export default EditEvent;
