import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";

function App() {
  const [previewUrl, setPreviewUrl] = useState<string>("");

  function handleChange(files: FileList | null) {
    if (files && files[0]) {
      const file = files[0];
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  }

  return (
    <main className="">
      <div className="flex flex-row bg-green-500">
        <div>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleChange(e.target.files)}
          />
          {previewUrl && (
            <img
              src={previewUrl}
              alt="Selected preview"
              className="mt-4 max-w-md"
            />
          )}
        </div>
        <div>
          {previewUrl && (
            <img
              src={previewUrl}
              alt="Selected preview"
              className="mt-4 max-w-md"
            />
          )}
        </div>
      </div>
    </main>
  );
}

export default App;
