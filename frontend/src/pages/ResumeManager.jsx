import React, { useState } from "react";
import API from "../apis/axios";
import { FaUpload, FaLinkedin, FaEye, FaPlus, FaTrash } from "react-icons/fa";

const ResumeManager = () => {
  const [resumeData, setResumeData] = useState({
    personal: {
      name: "",
      email: "",
      phone: "",
      address: "",
      linkedin: "",
      portfolio: "",
    },
    summary: "",
    skills: [],
    education: [],
    experience: [],
    projects: [],
    certifications: [],
    languages: [],
    hobbies: "",
  });

  const [uploadedFile, setUploadedFile] = useState(null);
  const [message, setMessage] = useState(""); // For success/error messages

  // --- Handlers ---
  const handlePersonalChange = (e) => {
    setResumeData({
      ...resumeData,
      personal: { ...resumeData.personal, [e.target.name]: e.target.value },
    });
  };

  const handleChange = (e) => {
    setResumeData({ ...resumeData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setUploadedFile(e.target.files[0]);
  };

  // Dynamic field handlers (add/remove items)
  const handleAddItem = (section) => {
    const newItem = section === "skills" || section === "languages"
      ? ""
      : { title: "", subtitle: "", start: "", end: "", description: "", link: "" };
    setResumeData({
      ...resumeData,
      [section]: [...resumeData[section], newItem],
    });
  };

  const handleRemoveItem = (section, index) => {
    const updated = resumeData[section].filter((_, i) => i !== index);
    setResumeData({ ...resumeData, [section]: updated });
  };

  const handleItemChange = (section, index, field, value) => {
    const updated = [...resumeData[section]];
    if (typeof updated[index] === "string") updated[index] = value;
    else updated[index][field] = value;
    setResumeData({ ...resumeData, [section]: updated });
  };

  // --- Submit Resume ---
  const handleSubmit = async () => {
    try {
      const formData = new FormData();
      if (uploadedFile) formData.append("file", uploadedFile);
      formData.append("personal", JSON.stringify(resumeData.personal));
      formData.append("summary", resumeData.summary);
      formData.append("skills", JSON.stringify(resumeData.skills));
      formData.append("education", JSON.stringify(resumeData.education));
      formData.append("experience", JSON.stringify(resumeData.experience));
      formData.append("projects", JSON.stringify(resumeData.projects));
      formData.append("certifications", JSON.stringify(resumeData.certifications));
      formData.append("languages", JSON.stringify(resumeData.languages));
      formData.append("hobbies", resumeData.hobbies);

      const res = await API.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMessage("Resume uploaded successfully!");
      console.log(res.data);
    } catch (err) {
      console.error(err);
      setMessage("Failed to upload resume");
    }
  };

  const generatePDF = async () => {
  try {
    const response = await API.post("/pdf/generate", resumeData, {
      responseType: "blob"
    });

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "resume.pdf");
    document.body.appendChild(link);
    link.click();
    link.remove();

  } catch (err) {
    console.error(err);
    alert("Failed to generate PDF");
  }
};

  return (
    <div className="min-h-screen bg-black text-white p-6 flex flex-col lg:flex-row gap-6">
      {/* Left Form */}
      <div className="lg:w-2/3 space-y-6">
        {/* Upload Section */}
        <div className="border-2 border-dashed border-gray-700 rounded-xl flex flex-col items-center justify-center py-12">
          <FaUpload className="text-3xl text-gray-400 mb-4" />
          <p className="font-medium">Upload Resume (Optional)</p>
          <p className="text-gray-400 text-sm mb-4">
            Drag & drop your file here or click to browse
          </p>
          <label className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-2 rounded-lg cursor-pointer">
            Upload
            <input type="file" className="hidden" onChange={handleFileChange} />
          </label>
          {uploadedFile && (
            <p className="text-sm text-gray-400 mt-2">{uploadedFile.name}</p>
          )}
        </div>

        {/* Personal Info */}
        <div className="bg-neutral-900 rounded-xl p-6 space-y-4">
          <h2 className="text-xl font-semibold">Personal Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {["name","email","phone","address","linkedin","portfolio"].map((field) => (
              <input
                key={field}
                type={field==="email"?"email":"text"}
                name={field}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={resumeData.personal[field]}
                onChange={handlePersonalChange}
                className="bg-neutral-800 p-3 rounded-lg text-white w-full outline-none"
              />
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="bg-neutral-900 rounded-xl p-6 space-y-2">
          <h2 className="text-xl font-semibold">Professional Summary</h2>
          <textarea
            name="summary"
            placeholder="Write a short summary about yourself..."
            value={resumeData.summary}
            onChange={handleChange}
            rows="4"
            className="bg-neutral-800 p-3 rounded-lg text-white w-full outline-none"
          />
        </div>

        {/* Dynamic Sections */}
        {["skills","education","experience","projects","certifications","languages"].map((section) => (
          <div key={section} className="bg-neutral-900 rounded-xl p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </h2>
              <button
                onClick={() => handleAddItem(section)}
                className="flex items-center gap-1 bg-gradient-to-r from-pink-500 to-purple-500 px-3 py-1 rounded-lg text-white text-sm"
              >
                <FaPlus /> Add
              </button>
            </div>

            {resumeData[section].map((item, index) => (
              <div key={index} className="border border-gray-700 p-3 rounded-lg space-y-2 relative">
                {section === "skills" || section === "languages" ? (
                  <input
                    type="text"
                    placeholder={section.slice(0,-1)}
                    value={item}
                    onChange={(e) => handleItemChange(section,index,null,e.target.value)}
                    className="bg-neutral-800 p-2 rounded-lg w-full outline-none"
                  />
                ) : (
                  <>
                    <input
                      type="text"
                      placeholder={section==="education"?"Degree/Institution":"Title/Role"}
                      value={item.title}
                      onChange={(e) => handleItemChange(section,index,"title",e.target.value)}
                      className="bg-neutral-800 p-2 rounded-lg w-full outline-none"
                    />
                    <input
                      type="text"
                      placeholder={section==="education"?"Institution":"Company/Project"}
                      value={item.subtitle}
                      onChange={(e) => handleItemChange(section,index,"subtitle",e.target.value)}
                      className="bg-neutral-800 p-2 rounded-lg w-full outline-none"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Start Date"
                        value={item.start}
                        onChange={(e) => handleItemChange(section,index,"start",e.target.value)}
                        className="bg-neutral-800 p-2 rounded-lg w-full outline-none"
                      />
                      <input
                        type="text"
                        placeholder="End Date"
                        value={item.end}
                        onChange={(e) => handleItemChange(section,index,"end",e.target.value)}
                        className="bg-neutral-800 p-2 rounded-lg w-full outline-none"
                      />
                    </div>
                    <textarea
                      placeholder="Description"
                      value={item.description}
                      onChange={(e) => handleItemChange(section,index,"description",e.target.value)}
                      className="bg-neutral-800 p-2 rounded-lg w-full outline-none"
                    />
                    {section==="projects" && (
                      <input
                        type="text"
                        placeholder="Project Link"
                        value={item.link}
                        onChange={(e) => handleItemChange(section,index,"link",e.target.value)}
                        className="bg-neutral-800 p-2 rounded-lg w-full outline-none"
                      />
                    )}
                  </>
                )}
                <button
                  onClick={() => handleRemoveItem(section,index)}
                  className="absolute top-2 right-2 text-red-500"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>
        ))}

        {/* Hobbies */}
        <div className="bg-neutral-900 rounded-xl p-6 space-y-2">
          <h2 className="text-xl font-semibold">Hobbies / Interests</h2>
          <input
            type="text"
            placeholder="Hobbies or Interests"
            name="hobbies"
            value={resumeData.hobbies}
            onChange={handleChange}
            className="bg-neutral-800 p-3 rounded-lg w-full outline-none"
          />
        </div>

        <button
  onClick={generatePDF}
  className="bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-2 rounded-lg font-semibold mt-4"
>
  Generate Resume PDF
</button>

        {message && <p className="text-green-400 mt-2">{message}</p>}
      </div>

      {/* Right Preview */}
      <div className="lg:w-1/3 space-y-6">
        <div className="bg-neutral-900 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">Resume Preview</h2>
          {(uploadedFile || resumeData.personal.name) ? (
            <div className="space-y-2 text-gray-300">
              <h3 className="text-xl font-semibold">{resumeData.personal.name}</h3>
              <p>{resumeData.personal.email}</p>
              <p>{resumeData.personal.phone}</p>
              <p>{resumeData.personal.address}</p>
              <p>{resumeData.personal.linkedin}</p>
              <p>{resumeData.personal.portfolio}</p>
              <p className="mt-2">{resumeData.summary}</p>

              {resumeData.skills.length>0 && (
                <p><strong>Skills:</strong> {resumeData.skills.join(", ")}</p>
              )}
              {resumeData.languages.length>0 && (
                <p><strong>Languages:</strong> {resumeData.languages.join(", ")}</p>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-gray-500 h-40">
              <FaEye className="text-3xl mb-2" />
              <p>Upload or fill resume to see preview.</p>
            </div>
          )}
        </div>

        {/* AI Chat placeholder */}
        <div className="bg-neutral-900 rounded-xl p-4 mt-6 flex flex-col h-64">
          <h2 className="text-lg font-semibold mb-2">AI Chat Not Implemented</h2>
          <div className="flex-1 overflow-y-auto bg-neutral-800 rounded-lg p-3 mb-3">
            <p className="text-gray-400 text-sm italic text-center">Messages will appear here...</p>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Type a message..."
              className="flex-1 p-2 rounded-lg bg-neutral-800 text-white outline-none"
              disabled
            />
            <button
              className="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg text-white font-semibold"
              disabled
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeManager;
