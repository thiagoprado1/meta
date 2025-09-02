
import React, { useState, useCallback, useMemo } from 'react';
import * as XLSX from 'xlsx';
import { UploadStatus, EventRow, MetaEvent } from './types';
import { sendMetaEvents } from './services/metaApiService';
import Input from './components/Input';
import FileUpload from './components/FileUpload';
import StatusDisplay from './components/StatusDisplay';
import SecurityWarning from './components/SecurityWarning';
import FormatGuide from './components/FormatGuide';
import TemplateDownloader from './components/TemplateDownloader';
import { RocketIcon } from './components/Icons';

// Hashes a string using SHA-256, as required by Meta's API.
const sha256 = async (str: string): Promise<string> => {
  const buffer = new TextEncoder().encode(str);
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
};


const App: React.FC = () => {
  const [pixelId, setPixelId] = useState<string>('');
  const [apiToken, setApiToken] = useState<string>('');
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<UploadStatus>(UploadStatus.IDLE);
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const [error, setError] = useState<string | null>(null);

  const isFormValid = useMemo(() => pixelId && apiToken && file, [pixelId, apiToken, file]);

  const resetState = () => {
    setStatus(UploadStatus.IDLE);
    setProgress({ current: 0, total: 0 });
    setError(null);
  };

  const handleFileChange = (selectedFile: File | null) => {
    setFile(selectedFile);
    resetState();
  };

  const parseFile = async (fileToParse: File): Promise<MetaEvent[]> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const data = e.target?.result;
          const workbook = XLSX.read(data, { type: 'binary' });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];
          const json: EventRow[] = XLSX.utils.sheet_to_json(worksheet);

          const eventPromises = json.map(async (row: EventRow) => {
            const userData: MetaEvent['user_data'] = {};
            if (row.email) userData.em = [await sha256(row.email.trim().toLowerCase())];
            if (row.phone) userData.ph = [await sha256(row.phone.toString().replace(/[^0-9]/g, ''))];
            if (row.first_name) userData.fn = [await sha256(row.first_name.trim().toLowerCase())];
            if (row.last_name) userData.ln = [await sha256(row.last_name.trim().toLowerCase())];
            if (row.ip_address) userData.client_ip_address = row.ip_address;
            if (row.user_agent) userData.client_user_agent = row.user_agent;
            
            const customData: MetaEvent['custom_data'] = {};
            if (row.value) customData.value = row.value;
            if (row.currency) customData.currency = row.currency;
            if (row.order_id) customData.order_id = row.order_id;
            
            return {
              event_name: row.event_name,
              event_time: row.event_time || Math.floor(Date.now() / 1000),
              user_data: userData,
              custom_data: Object.keys(customData).length > 0 ? customData : undefined,
              action_source: 'system_generated'
            } as MetaEvent;
          });
          
          const mappedEvents = await Promise.all(eventPromises);
          resolve(mappedEvents);
        } catch (err) {
          console.error(err);
          reject('Failed to parse the file. Please check the format and try again.');
        }
      };
      reader.onerror = () => reject('Error reading file.');
      reader.readAsBinaryString(fileToParse);
    });
  };

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    resetState();
    setStatus(UploadStatus.PARSING);

    try {
      const events = await parseFile(file);
      if (events.length === 0) {
        throw new Error("No events found in the file.");
      }
      
      setStatus(UploadStatus.SENDING);
      setProgress({ current: 0, total: events.length });
      
      await sendMetaEvents(pixelId, apiToken, events, (p) => setProgress(p));

      setStatus(UploadStatus.SUCCESS);
    } catch (err: any) {
      setStatus(UploadStatus.ERROR);
      setError(err.message || 'An unknown error occurred.');
    }
  }, [file, isFormValid, pixelId, apiToken]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
            <h1 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                Meta CAPI Event Uploader
            </h1>
            <p className="mt-2 text-gray-400">
                Boost your campaign intelligence by uploading custom events directly.
            </p>
        </header>
        
        <main className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-gray-700">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                id="pixelId"
                label="Meta Pixel ID"
                value={pixelId}
                onChange={(e) => setPixelId(e.target.value)}
                placeholder="Your Pixel ID"
                required
              />
              <Input
                id="apiToken"
                label="API Access Token"
                type="password"
                value={apiToken}
                onChange={(e) => setApiToken(e.target.value)}
                placeholder="Your secret token"
                required
              />
            </div>

            <FileUpload onFileChange={handleFileChange} file={file} />
            
            <button
              type="submit"
              disabled={!isFormValid || status === UploadStatus.SENDING}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/50 transform hover:scale-105 disabled:scale-100"
            >
              {status === UploadStatus.SENDING ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Sending Events...
                </>
              ) : (
                <>
                  <RocketIcon />
                  Upload and Send Events
                </>
              )}
            </button>
          </form>

          <StatusDisplay status={status} error={error} progress={progress} />
        </main>

        <footer className="mt-8 space-y-6">
            <TemplateDownloader />
            <FormatGuide />
            <SecurityWarning />
        </footer>
      </div>
    </div>
  );
};

export default App;
