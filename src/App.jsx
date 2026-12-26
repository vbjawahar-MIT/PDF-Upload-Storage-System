import { useEffect, useState } from "react";
import axios from "axios";
import { listFiles } from "./demo.js";
import SavedFiles from "./SavedFiles.jsx";
import "./App.css";

function App() {
const [title, setTitle] = useState("");
const [file, setFile] = useState(null);
const [saved, setSaved] = useState([]);

const loadSaved = () => listFiles().then(setSaved);
useEffect(() => { loadSaved(); }, []);

const handleFileChange = (e) => {
const selectedFile = e.target.files[0];

if (selectedFile) {
  setFile(selectedFile);
}
};

const handleUpload = async () => {
if (!title || !file) {
alert("Please Enter Title and Select PDF");
return;
}

const formData = new FormData();
formData.append("title", title);
formData.append("file", file);

try {
  const result = await axios.post(
    "http://localhost:5000/upload-pdf",
    formData
  );

  await loadSaved();
  alert(result.data.message);
  console.log(result.data);
} catch (error) {
  console.log(error);
  alert("Upload Failed");
}


};

return (

  <div className="head">
    <h1>📄 PDF CREATION</h1>
      <input type="text" className="form-control" placeholder="Enter PDF Title" onChange={(e) => setTitle(e.target.value)} required />
      <input type="file" className="submit-div" accept="application/pdf" onChange={handleFileChange} />
      <button onClick={handleUpload} className="Upload" > 🚀 Upload PDF </button>
      <SavedFiles files={saved} onChange={loadSaved} />
  </div>
);
}

export default App;
