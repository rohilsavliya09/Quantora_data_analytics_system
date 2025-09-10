import React from 'react';
import './File_Upload.css'
function FileUpload({ setFileId, setLoading, setCsvPreview, setShowPreview, loading }) {

  async function handleFileChange(e)
  {
    const selectedFile = e.target.files[0];
    
    if (!selectedFile) return;

    setLoading(true);

    // Preview CSV
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target.result;
      const lines = text.split('\n');
      const preview = lines.map(line => line.split(','));
      setCsvPreview(preview);
    };
    reader.readAsText(selectedFile);

    // Upload CSV
    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const res = await fetch('http://localhost:5000/upload', {
        method: 'POST',
        body: formData,
      });
      const result = await res.json();

      if (res.ok) {
        setFileId(result.file_id);
        setShowPreview(true);
      } else {
        alert(result.error || 'File upload failed');
      }
    } catch (err) {
      console.error(err);
      alert('Something went wrong while uploading.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="file-upload">
      <label htmlFor="file">📂 Upload CSV File:</label><br />
      <input
        type="file"
        id="file"
        accept=".csv"
        onChange={handleFileChange}
        disabled={loading}
        key={loading ? 'loading' : 'idle'}
      />
      {loading && <div className="loading">Uploading...</div>}
    </div>
  );
}

export default FileUpload;
