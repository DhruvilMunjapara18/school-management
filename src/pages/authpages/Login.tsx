import { Link } from 'react-router-dom';
import { Images } from '../../assets';
import InputField from '../../components/ui/InputField';



const Login = () => {
     return (
          <>
               <section >
                    <div className='container  min-h-screen flex justify-around items-center w-full  '>
                         {/* left part */}
                         <div className='hidden md:flex'>
                              <img src={Images.sidebar_logo} alt="logo" height={138} width={137} />
                         </div>

                         {/* right part */}
                         <div className='flex items-center justify-center '>
                              <div className='w-full max-w-[360px] '>
                                   <div className='flex justify-center items-center'>
                                        <img src={Images.sidebar_logo} alt="logo" width={58} height={58} />
                                   </div>
                                   <h2 className='md:text-[30px] text-[15px] font-semibold text-center'>Log in to your account</h2>
                                   <p className="text-[#667085] md:text-[16px] text-[9px] font-[400] text-center mb-6">Welcome back! Please enter your details.</p>
                                   <form >
                                        <div className='mb-[14px]'>
                                             <label htmlFor="email" className=' md:text-sm text-[12px] font-medium mb-[5px]'>Email</label>
                                             {/* <input type="email" placeholder='Enter email' className='w-full px-4 py-2 border rounded-md ' />
                                              */}
                                             <InputField type='email' className='md:placeholder:text-[16px] placeholder:text-[10px]' placeholder='Enter email' name="email" />
                                        </div>
                                        <div className='mb-5'>
                                             <label htmlFor="password" className=' md:text-sm text-[12px] font-medium mb-[5px]'>Password</label>
                                             <InputField type='password' className='   md:placeholder:text-[16px] placeholder:text-[10px]' placeholder='Enter password' name="password" />
                                        </div>
                                        <div className="flex items-center justify-between md:text-sm text-[9px] mb-6 gap-[70px]">
                                             <label htmlFor="" className='flex items-center'>
                                                  <input type="checkbox" className="mr-2" />
                                                  Remember for 30 days
                                             </label>
                                             <a href="#" className="text-[#1366D9] md:text-sm text-[9px] hover:underline">Forgot password</a>
                                        </div>
                                        <div className='mb-4 md:text-sm text-[10px]'>
                                             <button className="w-full bg-[#1366D9] text-white py-2 px-4 rounded-md hover:bg-blue-700 transition">Sign in</button>
                                             <button className="w-full mt-3 border border-[#D0D5DD] py-2 rounded-md flex items-center justify-center gap-2"><img src={Images.google_logo} alt="google_logo" width={24} height={24} />Sign in with Google</button>
                                        </div>
                                   </form>
                                   <p className="text-center mt-8 md:text-sm text-[11px]">
                                        Don’t have an account? 
                                        <Link to="/dashboard" className="text-[#1366D9] hover:underline">Sign up</Link>
                                   </p>
                              </div>
                         </div>
                    </div>
               </section>
          </>
     )
}

export default Login;
