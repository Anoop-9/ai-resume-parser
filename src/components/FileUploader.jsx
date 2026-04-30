import React, { useState } from 'react';
import { Upload, FileText, X, Plus } from 'lucide-react';
import './FileUploader.css';

const FileUploader = ({ onFileSelect }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
      onFileSelect(droppedFile);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      onFileSelect(selectedFile);
    }
  };

  const removeFile = (e) => {
    e.preventDefault();
    setFile(null);
  };

  return (
    <div className={`file-uploader-box-premium ${isDragging ? 'dragging' : ''}`}>
      <input
        type="file"
        id="resume-upload"
        className="file-input-hidden"
        accept=".pdf,.docx"
        onChange={handleFileChange}
      />
      <label htmlFor="resume-upload" className="upload-dropzone" onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}>
        {file ? (
          <div className="file-box-premium">
            <div className="file-info-left">
              <div className="file-icon-box">
                <FileText size={18} />
              </div>
              <div className="file-details-text">
                <span className="file-name">{file.name}</span>
                <span className="file-size">{(file.size / 1024).toFixed(1)}KB</span>
              </div>
              <button className="remove-file-btn" onClick={removeFile}>
                <X size={14} />
              </button>
            </div>
            <div className="plus-icon-box">
              <Plus size={18} />
            </div>
          </div>
        ) : (
          <div className="upload-placeholder-box">
            <Upload size={32} className="upload-icon-muted" />
            <span>Drop your file here</span>
          </div>
        )}
      </label>
    </div>
  );
};

export default FileUploader;
