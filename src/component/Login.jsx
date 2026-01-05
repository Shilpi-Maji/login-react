import React from 'react'
import { useState } from "react"
import { findUser, resetPassword } from "../utils/auth";
import { Link } from "react-router-dom";



function Login() {

  const [showPassword, setShowPassword] = useState(false);


       const [form, setForm] = useState({
        email: "",
        password: "",
      });
    
      const [errors, setErrors] = useState("");
    
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const passwordRegex = /^(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{5,10}$/;
    
      const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };
    
     const handleSubmit = (e) => {
    e.preventDefault();

    const user = findUser(form.email, form.password);

    if (!user) {
      setError("Invalid email or password");
      return;
    }
    
       console.log("✅ LOGIN SUCCESS:", user);
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    
       
    




resetPassword(email, "TEMP_PASSWORD"); // or send email
alert("Password reset link sent");
navigate("/login");




    setForm({ email: "", password: "" });
  };
      

  //       const handleForgotPassword = () => {
  //   const email = prompt("Enter your registered email");
  //   if (!email) return;

  //   const newPassword = prompt("Enter new password");
  //   if (!newPassword) return;

  //   resetPassword(email, newPassword);
  //   alert("Password reset successful!");
  // };
      return (
        <div className='bg-[url("bg.svg")] sm:bg-cover lg:bg-contain w-full bg-no-repeat bg-center min-h-screen relative'>
          <div className="max-w-lg w-full m-auto h-fit absolute inset-0 bg-white/20 backdrop-blur-lg text-white border border-dashed border-white/30 p-6 rounded-2xl">
            {/* header */}
            <div className="text-center">
              <h1 className="text-2xl sm:text-4xl font-bold">Welcome Back</h1>
              <p className="text-md opacity-90">Login in with Email</p>
            </div>
            {/* form starts */}
            <form className="space-y-4" onSubmit={handleSubmit} noValidate>
              {/* EMAIL */}
              <div>
                <label className="text-lg block mb-1">E-mail</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="example@gmail.com"
                  className="w-full rounded-lg bg-transparent border border-white/40 px-4 py-3.5 outline-none placeholder-white text-xl"
                />
             
              </div>
    
              {/* PASSWORD */}
              <div>
                <label className="text-lg block mb-1">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="@#*%"
                    className="w-full rounded-lg bg-transparent border border-white/40 px-4 py-3.5 outline-none placeholder-white text-xl"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 opacity-80 cursor-pointer" onClick={() => setShowPassword(!showPassword)}>
                    <img src={showPassword ? "/eye-off.png" : "/eye.png"} alt="eye-image" />
                  </span>
                </div>
                
              </div>
    
               {/* forgot password */}
               <div className='flex justify-between'>
                <div>Remember me</div>
                <div><Link
  to="/forgot-password"
  className="underline cursor-pointer"
>
  Forgot Password?
</Link>
</div>
               </div>
              {/* BUTTON */}
              <button type="submit" className="w-full bg-[#9C0131] hover:bg-red-800 rounded-lg py-3 font-medium mt-2">
                {/* <Link to="/login" className="font-semibold cursor-pointer text-black"> */}
  Login
{/* </Link> */}

              </button>
            </form>
            {/* lower division */}
            <div className="flex items-center gap-3 my-6 text-sm opacity-80 w-xs mx-auto">
              <span className="flex-1 h-px bg-white/30"></span>
              OR
              <span className="flex-1 h-px bg-white/30"></span>
            </div>
    
            {/* GOOGLE BUTTON */}
            <button className="w-full bg-white text-black rounded-lg py-3 flex items-center justify-center gap-2">
              <img src="/google.png" alt="google" className="w-5 h-5" />
              Continue with Google
            </button>
    
            {/* FOOTER */}
            <p className="text-center text-sm mt-4 opacity-90">
              Don’t have account?{" "}
              <span className="font-semibold cursor-pointer text-black"><Link to="/signup" className="">Register Now</Link></span>
            </p>
          </div>
        </div>
      )  
  
}

export default Login
