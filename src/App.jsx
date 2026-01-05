import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./component/Home";
import SignIn from "./component/SignIn";
import Login from "./component/Login";
import ForgotPassword from "./component/ForgotPassword";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* HOME – both together */}
        <Route path="/" element={<Home />} />

        {/* Individual pages */}
        <Route path="/signup" element={<SignIn />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* 404 */}
        <Route path="*" element={<h1>Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Sidebar from "./components/Sidebar";
// import Dashboard from "./pages/Dashboard";
// import Skills from "./pages/Skills";

// function App() {
//   return (
//     <BrowserRouter>
//       <div className="flex min-h-screen bg-slate-100">
//         <Sidebar />

//         <main className="flex-1 p-6">
//           <Routes>
//             <Route path="/" element={<Dashboard />} />
//             <Route path="/skills" element={<Skills />} />
//           </Routes>
//         </main>
//       </div>
//     </BrowserRouter>
//   );
// }

// export default App;

