
import React, { useRef } from 'react';
import { UploadCloudIcon, FileIcon, XIcon } from './Icons';

interface FileUploadProps {
  onFileChange: (file: File | null) => void;
  file: File | null;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileChange, file }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFileChange(e.target.files ? e.target.files[0] : null);
  };
  
  const handleRemoveFile = (e: React.MouseEvent) => {
      e.stopPropagation();
      onFileChange(null);
      if(fileInputRef.current) {
          fileInputRef.current.value = "";
      }
  }

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <div>
        <label className="block mb-2 text-sm font-medium text-gray-300">
            Upload Events File (.xlsx, .csv)
        </label>
        <div
            onClick={openFileDialog}
            className="flex justify-center items-center w-full px-6 py-10 border-2 border-gray-600 border-dashed rounded-lg cursor-pointer bg-gray-700/50 hover:bg-gray-700 transition"
        >
            {file ? (
                <div className="flex items-center gap-4 text-center">
                    <FileIcon className="w-8 h-8 text-blue-400" />
                    <div>
                        <p className="font-semibold text-white">{file.name}</p>
                        <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(2)} KB</p>
                    </div>
                    <button onClick={handleRemoveFile} className="p-1 rounded-full hover:bg-gray-600 transition-colors">
                        <XIcon className="w-5 h-5" />
                    </button>
                </div>
            ) : (
                <div className="text-center">
                    <UploadCloudIcon className="w-10 h-10 mx-auto text-gray-500" />
                    <p className="mt-2 text-sm text-gray-400">
                        <span className="font-semibold text-blue-400">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-gray-500">Supported formats: XLSX, CSV</p>
                </div>
            )}
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileSelect}
                className="hidden"
                accept=".xlsx, .xls, .csv"
            />
        </div>
    </div>
  );
};

export default FileUpload;
