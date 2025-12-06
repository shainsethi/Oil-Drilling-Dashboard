'use client';

import { useState, useRef } from 'react';
import styles from '@/styles/components/FileUpload.module.css';

interface FileUploadProps {
  onUploadSuccess: (data: any) => void;
}

export default function FileUpload({ onUploadSuccess }: FileUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    await uploadFile(file);
  };

  const uploadFile = async (file: File) => {
    setUploading(true);
    setMessage({ type: '', text: '' });

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({
          type: 'success',
          text: `✓ Successfully uploaded ${data.wellName} with ${data.dataPointsCount} data points`
        });
        onUploadSuccess(data);
        
        // Refresh wells list
        if ((window as any).refreshWellsList) {
          (window as any).refreshWellsList();
        }
        
        // Clear the input
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      } else {
        setMessage({
          type: 'error',
          text: `✗ ${data.error || 'Upload failed'}`
        });
      }
    } catch (error) {
      setMessage({
        type: 'error',
        text: '✗ Failed to upload file. Please try again.'
      });
      console.error('Upload error:', error);
    } finally {
      setUploading(false);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={styles.container}>
      <input
        ref={fileInputRef}
        type="file"
        accept=".xlsx,.xls"
        onChange={handleFileSelect}
        className={styles.hiddenInput}
        disabled={uploading}
      />
      
      <button
        onClick={handleButtonClick}
        className={styles.uploadButton}
        disabled={uploading}
      >
        {uploading ? (
          <>
            <div className="spinner"></div>
            Uploading...
          </>
        ) : (
          <>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Upload
          </>
        )}
      </button>

      {message.text && (
        <div className={`${styles.message} ${styles[message.type]}`}>
          {message.text}
        </div>
      )}
    </div>
  );
}
