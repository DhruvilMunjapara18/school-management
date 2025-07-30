import { Link, useNavigate } from "react-router-dom";
import { Images } from "../../assets";
import InputField from "../../components/ui/form/InputField";
import { useLoginMutation } from "../../store/auth/authApi";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Button from "../../components/ui/Button";

const loginSchema = yup.object({
  email: yup
    .string()
    .required("Email is required")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+\.[a-z]{2,3}$/,
      "Invalid email format"
    ),
  password: yup
    .string()
    .required("Password is required")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^(){}[\]\\/|~`<>.,;:'\"+\-=_]).{8,}$/,
      "Must contain 8 characters, 1 uppercase, 1 lowercase, 1 number, and 1 special character"
    ),
});

type LoginFormInputs = yup.InferType<typeof loginSchema>;

const Login = () => {
  const navigate = useNavigate();
  const [login, { isLoading }] = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormInputs) => {
    try {
      const res = await login(data).unwrap();
      if (res?.status === 200 && res?.data) {
        const { token, user }: any = res.data;
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify({ user }));
        toast.success(res?.message || "Login successful");
        navigate("/dashboard");
      }
    } catch (err: any) {
      toast.error(err?.data?.message || "Login failed");
      console.error("Login Error:", err);
    }
  };

  return (
    <section>
      <div className="container min-h-screen flex justify-around items-center w-full">
        {/* Left Part */}
        <div className="hidden md:flex">
          <img src={Images.sidebar_logo} alt="logo" height={138} width={137} />
        </div>

        {/* Right Part */}
        <div className="flex items-center justify-center">
          <div className="w-full max-w-[360px]">
            <div className="flex justify-center items-center">
              <img
                src={Images.sidebar_logo}
                alt="logo"
                width={58}
                height={58}
              />
            </div>
            <h2 className="md:text-[30px] text-[15px] font-semibold text-center">
              Log in to your account
            </h2>
            <p className="text-[#667085] md:text-[16px] text-[9px] font-[400] text-center mb-6">
              Welcome back! Please enter your details.
            </p>

          
            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Email */}
              <div className="mb-[14px]">
                <label
                  htmlFor="email"
                  className="md:text-sm text-[12px] font-medium mb-[5px]"
                >
                  Email
                </label>
                <InputField
                  type="email"
                  placeholder="Enter email"
                  {...register("email")}
                  className="md:placeholder:text-[16px] placeholder:text-[10px]"
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div className="mb-5">
                <label
                  htmlFor="password"
                  className="md:text-sm text-[12px] font-medium mb-[5px]"
                >
                  Password
                </label>
                <InputField
                  type="password"
                  placeholder="Enter password"
                  {...register("password")}
                  className="md:placeholder:text-[16px] placeholder:text-[10px]"
                />
                {errors.password && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between md:text-sm text-[9px] mb-6 gap-[70px]">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  Remember for 30 days
                </label>
                <a href="#" className="text-[#1366D9] hover:underline">
                  Forgot password
                </a>
              </div>

              {/* Buttons */}
              <div className="mb-4 md:text-sm text-[10px]">
                <Button
                  className={`w-full py-2 px-4 rounded-md text-xs md:text-sm font-medium transition-all flex items-center justify-center gap-2 
                    ${
                      isLoading
                        ? "bg-blue-400 cursor-not-allowed"
                        : "bg-[#1366D9] text-white hover:bg-blue-700"
                    }`}
                  type="submit"
                  disabled={isLoading}
                >
                  {isLoading ? "Signing in..." : "Sign in"}
                </Button>

                <Button
                  className="w-full mt-3 py-2 px-4 rounded-md text-xs md:text-sm font-medium border border-[#D0D5DD] flex items-center justify-center gap-2"
                  variant="signgoogle"
                  icon={Images.google_logo}
                >
                  Sign in with Google
                </Button>
              </div>
            </form>

            <p className="text-center mt-8 md:text-sm text-[11px] flex justify-center gap-2">
              Don’t have an account?
              <Link to="#" className="text-[#1366D9] hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
