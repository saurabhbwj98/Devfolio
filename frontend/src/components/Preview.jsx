import React from "react";

const Preview = ({ data }) => {
  if (!data) return null;

  const { name, title, about, skills = [], projects = [], contact } = data;

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 w-full md:w-2/3 mx-auto border border-gray-100">
      {/* Header */}
      <header className="text-center border-b pb-4 mb-4">
        <h1 className="text-3xl font-bold text-gray-900">
          {name || "Your Name"}
        </h1>
        <p className="text-gray-600 text-lg">
          {title || "Your Profession / Role"}
        </p>
      </header>

      {/* About Section */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 border-b pb-1 mb-2">
          About
        </h2>
        <p className="text-gray-700 leading-relaxed">
          {about ||
            "Write something about yourself here... your journey, passion, and skills."}
        </p>
      </section>

      {/* Skills Section */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 border-b pb-1 mb-2">
          Skills
        </h2>
        <div className="flex flex-wrap gap-2">
          {skills.length > 0 ? (
            skills.map((skill, i) => (
              <span
                key={i}
                className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full"
              >
                {skill}
              </span>
            ))
          ) : (
            <p className="text-gray-600">No skills added yet.</p>
          )}
        </div>
      </section>

      {/* Projects Section */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 border-b pb-1 mb-2">
          Projects
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.length > 0 ? (
            projects.map((proj, i) => (
              <div
                key={i}
                className="p-3 border rounded-lg shadow-sm bg-gray-50 hover:shadow-md transition"
              >
                <h3 className="font-semibold text-gray-900">{proj.name}</h3>
                <p className="text-gray-700 text-sm mb-2">{proj.description}</p>
                {proj.link && (
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 text-sm hover:underline"
                  >
                    View Project →
                  </a>
                )}
              </div>
            ))
          ) : (
            <p className="text-gray-600">No projects added yet.</p>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section>
        <h2 className="text-xl font-semibold text-gray-800 border-b pb-1 mb-2">
          Contact
        </h2>
        <ul className="text-gray-700 space-y-1">
          <li>
            📧 <strong>Email:</strong> {contact?.email || "example@email.com"}
          </li>
          <li>
            📞 <strong>Phone:</strong> {contact?.phone || "+91 99999 99999"}
          </li>
          <li>
            🌐 <strong>Website:</strong>{" "}
            {contact?.website || "https://yourportfolio.com"}
          </li>
        </ul>
      </section>
    </div>
  );
};

export default Preview;
