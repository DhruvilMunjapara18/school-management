import { Link, useNavigate } from "react-router-dom";
import { Images } from "../../assets";
import InputField from "../../components/ui/InputField";
import { useLoginMutation } from "../../store/auth/authApi";
import { toast } from "react-toastify";
import { useState, type FormEvent } from "react";
import Button from "../../components/ui/Button";

const Login = () => {
  const [error, setError] = useState<FormData>({ email: "", password: " " });
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [login, { isLoading }] = useLoginMutation();
  console.log(isLoading);

  interface FormData{
      email: string;
      password: string
  }


  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError({ email: "", password: "" });
    try {
      const res = await login({ email, password }).unwrap();
      console.log("Response:", res);

      if (res?.status === 200 && res?.data) {
        const { token, user }: any = res.data;
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify({ user }));
        toast.success(res?.message || "Login successful");
        navigate("/dashboard");
      }
    } catch (err: any) {
      const errors = err?.data?.data?.errors;
      if (errors) {
        setError({
          email: errors.email?.[0] || "",
          password: errors.password?.[0] || "",
        });
      } else {
        toast.error(err?.data?.message || "Login failed");
        console.error("Login Error:", error);
      }
    }
  };

  return (
    <>
      <section>
        <div className="container  min-h-screen flex justify-around items-center w-full  ">
          {/* left part */}
          <div className="hidden md:flex">
            <img
              src={Images.sidebar_logo}
              alt="logo"
              height={138}
              width={137}
            />
          </div>

          {/* right part */}
          <div className="flex items-center justify-center ">
            <div className="w-full max-w-[360px] ">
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
              <form onSubmit={handleSubmit}>
                <div className="mb-[14px]">
                  <label
                    htmlFor="email"
                    className=" md:text-sm text-[12px] font-medium mb-[5px]"
                  >
                    Email
                  </label>
                  <InputField
                    type="email"
                    className="md:placeholder:text-[16px] placeholder:text-[10px]"
                    placeholder="Enter email"
                    name="email"
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                  />
                  {error.email && (
                    <p className="text-red-500 text-xs mt-1">{error.email}</p>
                  )}
                </div>
                <div className="mb-5">
                  <label
                    htmlFor="password"
                    className=" md:text-sm text-[12px] font-medium mb-[5px]"
                  >
                    Password
                  </label>
                  <InputField
                    type="password"
                    className="   md:placeholder:text-[16px] placeholder:text-[10px]"
                    placeholder="Enter password"
                    name="password"
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                  />
                  {error.password && (
                    <p className="text-red-500 text-xs mt-1">
                      {error.password}
                    </p>
                  )}
                </div>
                <div className="flex items-center justify-between md:text-sm text-[9px] mb-6 gap-[70px]">
                  <label htmlFor="" className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    Remember for 30 days
                  </label>
                  <a
                    href="#"
                    className="text-[#1366D9] md:text-sm text-[9px] hover:underline"
                  >
                    Forgot password
                  </a>
                </div>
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
                <Link to="#" className="text-[#1366D9] hover:underline ">
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Login;
