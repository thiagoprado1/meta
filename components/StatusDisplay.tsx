
import React from 'react';
import { UploadStatus } from '../types';
import { CheckCircleIcon, XCircleIcon } from './Icons';

interface StatusDisplayProps {
  status: UploadStatus;
  error: string | null;
  progress: {
    current: number;
    total: number;
  };
}

const StatusDisplay: React.FC<StatusDisplayProps> = ({ status, error, progress }) => {
  if (status === UploadStatus.IDLE || status === UploadStatus.PARSING) {
    return null;
  }

  if (status === UploadStatus.SENDING) {
    const percentage = progress.total > 0 ? Math.round((progress.current / progress.total) * 100) : 0;
    return (
      <div className="mt-6">
        <div className="flex justify-between mb-1">
          <span className="text-base font-medium text-blue-400">Sending Events</span>
          <span className="text-sm font-medium text-blue-400">{progress.current} / {progress.total}</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2.5">
          <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${percentage}%` }}></div>
        </div>
      </div>
    );
  }

  if (status === UploadStatus.SUCCESS) {
    return (
      <div className="mt-6 p-4 text-sm text-green-300 bg-green-900/50 rounded-lg flex items-center gap-3" role="alert">
        <CheckCircleIcon className="w-5 h-5"/>
        <div>
          <span className="font-medium">Success!</span> All {progress.total} events were sent successfully.
        </div>
      </div>
    );
  }

  if (status === UploadStatus.ERROR && error) {
    return (
      <div className="mt-6 p-4 text-sm text-red-300 bg-red-900/50 rounded-lg flex items-center gap-3" role="alert">
        <XCircleIcon className="w-5 h-5"/>
        <div>
          <span className="font-medium">Error:</span> {error}
        </div>
      </div>
    );
  }

  return null;
};

export default StatusDisplay;
