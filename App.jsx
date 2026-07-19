import { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    company: "",
    skills: "",
  });

  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const generateLetter = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const genAI = new GoogleGenerativeAI(
        import.meta.env.VITE_GEMINI_API_KEY
      );

      const model = genAI.getGenerativeModel({
        model: "gemini-1.5-flash",
      });

      const prompt = `
Generate a professional cover letter.

Candidate Name: ${formData.name}
Job Role: ${formData.role}
Target Company: ${formData.company}
Skills: ${formData.skills}
`;

      const result = await model.generateContent(prompt);

      setCoverLetter(result.response.text());
    } catch (error) {
      console.log(error);
      setCoverLetter("Error generating cover letter.");
    }

    setLoading(false);
  };

  const copyText = () => {
    navigator.clipboard.writeText(coverLetter);
    alert("Copied Successfully");
  };

  return (
    <div className="container">
      <h1>AI Cover Letter Generator</h1>

      <form onSubmit={generateLetter}>
        <input
          type="text"
          name="name"
          placeholder="Candidate Name"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="role"
          placeholder="Job Role"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="company"
          placeholder="Company Name"
          onChange={handleChange}
          required
        />

        <textarea
          name="skills"
          placeholder="Skills"
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit">
          Generate Cover Letter
        </button>
      </form>

      {loading && <h3>Generating...</h3>}

      {coverLetter && (
        <div className="output">
          <h2>Generated Cover Letter</h2>

          <p>{coverLetter}</p>

          <button onClick={copyText}>
            Copy to Clipboard
          </button>
        </div>
      )}
    </div>
  );
}

export default App;