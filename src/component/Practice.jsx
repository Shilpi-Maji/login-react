import { useState } from "react";

function Practice() {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("Email and Password are required");
      return;
    }

    console.log("Form Data:", form);
    // send to API here
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      {/* EMAIL */}
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        className="w-full border p-3 rounded"
      />

      {/* PASSWORD */}
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        className="w-full border p-3 rounded"
      />

      <button
        type="submit"
        className="w-full bg-red-600 text-white py-3 rounded"
      >
        Sign In
      </button>

    </form>
  );
}

export default Practice;
