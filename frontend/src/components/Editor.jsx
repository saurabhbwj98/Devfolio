import React from "react";

function Input({ label, value, onChange }) {
  return (
    <label className="block mb-2">
      <div className="text-sm text-slate-600">{label}</div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full p-2 border rounded"
      />
    </label>
  );
}
export default function Editor({ value, onChange, templates, setTemplates }) {
  function setField(key, v) {
    onChange({ ...value, [key]: v });
  }
  function setSkill(idx, v) {
    const skills = [...value.skills];
    skills[idx] = v;
    onChange({ ...value, skills });
  }
  function addSkill() {
    onChange({ ...value, skills: [...value.skills, ""] });
  }
  function addProject() {
    onChange({
      ...value,
      projects: [...value.projects, { title: "", desc: "" }],
    });
  }
  function setProject(i, key, v) {
    const projects = value.projects.map((p, idx) =>
      idx === i ? { ...p, [key]: v } : p
    );
    onChange({ ...value, projects });
  }

  async function loadTemplate(id) {
    const res = await fetch(`http://127.0.0.1:8000/templates/${id}`);
    const json = await res.json();
    onChange(json);
  }
  return (
    <div className="bg-white rounded p-4 shadow">
      <h2 className="text-lg font-semibold mb-2">Editor</h2>
      <Input
        label="Title"
        value={value.title}
        onChange={(v) => setField("title", v)}
      />
      <Input
        label="Name"
        value={value.name}
        onChange={(v) => setField("name", v)}
      />
      <label className="block mb-2">
        <div className="text-sm text-slate-600">Bio</div>
        <textarea
          value={value.bio}
          onChange={(e) => setField("bio", e.target.value)}
          className="w-full p-2 border rounded"
        />
      </label>

      <div className="mt-3">
        <div className="flex justify-between items-center">
          <div className="text-sm text-slate-600">Skills</div>
          <button onClick={addSkill} className="text-sm text-blue-600">
            + add
          </button>
        </div>
        {value.skills.map((s, i) => (
          <input
            key={i}
            value={s}
            onChange={(e) => setSkill(i, e.target.value)}
            className="w-full p-2 border rounded mt-1"
          />
        ))}
      </div>
      <div className="mt-3">
        <div className="flex justify-between items-center">
          <div className="text-sm text-slate-600">Projects</div>
          <button onClick={addProject} className="text-sm text-blue-600">
            + add
          </button>
        </div>
        {value.projects.map((p, i) => (
          <div key={i} className="mt-2 border p-2 rounded">
            <input
              placeholder="Title"
              value={p.title}
              onChange={(e) => setProject(i, "title", e.target.value)}
              className="w-full p-1 border rounded mb-1"
            />
            <textarea
              placeholder="Description"
              value={p.desc}
              onChange={(e) => setProject(i, "desc", e.target.value)}
              className="w-full p-1 border rounded"
            />
          </div>
        ))}
      </div>
      <div className="mt-4">
        <div className="text-sm text-slate-600 mb-1">Saved Templates</div>
        <div className="flex gap-2 flex-wrap">
          {templates.map((t) => (
            <button
              key={t.id}
              onClick={() => loadTemplate(t.id)}
              className="px-3 py-1 bg-slate-100 rounded"
            >
              {t.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
