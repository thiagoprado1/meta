
import React from 'react';
import { ShieldAlertIcon } from './Icons';

const SecurityWarning: React.FC = () => {
  return (
    <div className="p-4 text-sm text-yellow-300 bg-yellow-900/50 rounded-lg flex items-start gap-3">
        <ShieldAlertIcon className="w-6 h-6 flex-shrink-0 mt-0.5" />
        <div>
            <h3 className="font-bold">Security Warning</h3>
            <p className="mt-1">
                For your security, never use your primary Meta account's API token here. Always generate a temporary token with limited permissions for tools like this. Your API token is processed in your browser and could be exposed. This tool is intended for demonstration or use in a trusted environment.
            </p>
        </div>
    </div>
  );
};

export default SecurityWarning;
