
import React, { useState } from 'react';
import { ChevronDownIcon } from './Icons';


const FormatGuide: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    const requiredColumns = ['event_name'];
    const optionalColumns = [
        'event_time (unix timestamp)', 'email', 'phone', 'first_name', 'last_name', 
        'ip_address', 'user_agent', 'value (number)', 'currency (e.g., USD)', 'order_id'
    ];

    return (
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center p-4 text-left font-medium text-white"
            >
                <span>File Format Guide</span>
                <ChevronDownIcon className={`w-5 h-5 transform transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
                <div className="p-4 border-t border-gray-700 text-gray-400 text-sm">
                    <p className="mb-4">
                        Your .xlsx or .csv file must have a header row with the following column names. Only `event_name` is mandatory.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <h4 className="font-semibold text-white mb-2">Required Column:</h4>
                            <ul className="list-disc list-inside space-y-1">
                                {requiredColumns.map(col => <li key={col}><code className="bg-gray-700 p-1 rounded text-xs">{col}</code></li>)}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-white mb-2">Optional Columns:</h4>
                            <ul className="list-disc list-inside space-y-1">
                                {optionalColumns.map(col => <li key={col}><code className="bg-gray-700 p-1 rounded text-xs">{col}</code></li>)}
                            </ul>
                        </div>
                    </div>
                    <p className="mt-4 text-xs">
                        <strong>Note:</strong> User data (email, phone, name) will be automatically hashed before being sent to Meta for privacy. `event_time` defaults to the current time if not provided.
                    </p>
                </div>
            )}
        </div>
    );
};

export default FormatGuide;
