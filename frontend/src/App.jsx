import React, { useState, useEffect } from "react";
import Editor from "./components/Editor";
import Preview from "./components/Preview";
import Navbar from "./components/Navbar";
import { listTemplates, savePortfolio } from "./api";

function App() {
  const [formData, setFormData] = useState({
    title: "My Devfolio",
    name: "Your Name",
    bio: "Short bio here",
    skills: ["Python", "React", "SQL"],
    projects: [{ title: "Project A", desc: "Description" }],
  });

  const [templates, setTemplates] = useState([]);

  useEffect(() => {
    listTemplates()
      .then((r) => setTemplates(r.data))
      .catch(() => {});
  }, []);

  const handleSave = async () => {
    try {
      await savePortfolio(formData);
      alert("Portfolio saved successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to save portfolio.");
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar onSave={handleSave} />
      <div className="container mx-auto p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <Editor
          value={formData}
          onChange={setFormData}
          templates={templates}
          setTemplates={setTemplates}
        />
        <Preview data={formData} />
      </div>
    </div>
  );
}

export default App;
