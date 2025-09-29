import  { useState } from "react";

export default function MultiUpload() {
  const [files, setFiles] = useState<File[]>([]);
  const [urls, setUrls] = useState<string[]>([]);

  const handleUpload = async () => {
    const uploadedUrls: string[] = [];

    for (const file of files) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "qolpgpxs");

      const res = await fetch(
        "https://api.cloudinary.com/v1_1/nguyentrung/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();
      uploadedUrls.push(data.secure_url);
    }

    setUrls(uploadedUrls);
  };

  return (
    <div>
      <h2>Upload nhiều file lên Cloudinary</h2>
      <input
        type="file"
        multiple
        onChange={(e) => setFiles(Array.from(e.target.files || []))}
      />
      <button onClick={handleUpload}>Upload</button>

      <div>
        {urls.map((url, i) => (
          <img key={i} src={url} alt="uploaded" width={200} />
        ))}
      </div>
    </div>
  );
}
