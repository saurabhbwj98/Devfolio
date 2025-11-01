import React, { useState } from "react";

const Form = ({ data, setData }) => {
  const [form, setForm] = useState(data);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setData({ ...form, [name]: value });
  };

  return (
    <form className="space-y-4 bg-white shadow-md p-4 rounded-lg border border-gray-100">
      <div>
        <label className="block font-semibold mb-1">Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        />
      </div>
      <div>
        <label className="block font-semibold mb-1">Title</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        />
      </div>
      <div>
        <label className="block font-semibold mb-1">About</label>
        <textarea
          name="about"
          value={form.about}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        />
      </div>
    </form>
  );
};

export default Form;
