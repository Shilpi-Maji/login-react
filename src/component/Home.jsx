import React from "react";
import SignIn from "./SignIn";
import Login from "./Login";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="text-center">
      <span><Link to="/signup" className="font-bold cursor-pointer mr-5">
  Sign In
</Link></span>
      <span>
                 <Link to="/login" className="font-bold cursor-pointer text-black">
  Login
</Link>
      </span>
    
    </div>
  );
}

export default Home;
