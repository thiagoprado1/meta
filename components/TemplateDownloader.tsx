
import React from 'react';
import * as XLSX from 'xlsx';
import { DownloadIcon } from './Icons';

const TemplateDownloader: React.FC = () => {

    const handleDownload = () => {
        // Define sample data that includes all possible columns
        const sampleData = [
            {
                event_name: 'Purchase',
                event_time: Math.floor(Date.now() / 1000) - 3600,
                email: 'john.doe@example.com',
                phone: '15551234567',
                first_name: 'John',
                last_name: 'Doe',
                ip_address: '123.123.123.123',
                user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ...',
                value: 199.99,
                currency: 'USD',
                order_id: 'ORDER12345'
            },
            {
                event_name: 'Lead',
                event_time: Math.floor(Date.now() / 1000) - 7200,
                email: 'jane.smith@example.com',
                phone: '15557654321',
                first_name: 'Jane',
                last_name: 'Smith',
                ip_address: '124.124.124.124',
                user_agent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) ...',
                value: null,
                currency: null,
                order_id: null
            }
        ];

        // Create a worksheet from the sample data
        const worksheet = XLSX.utils.json_to_sheet(sampleData);
        
        // Create a new workbook
        const workbook = XLSX.utils.book_new();
        
        // Append the worksheet to the workbook
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Events-Template');
        
        // Trigger the file download
        XLSX.writeFile(workbook, 'Meta_CAPI_Events_Template.xlsx');
    };

    return (
        <div className="text-center">
            <button
                onClick={handleDownload}
                className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
            >
                <DownloadIcon className="w-4 h-4" />
                Download a formatting template (.xlsx)
            </button>
        </div>
    );
};

export default TemplateDownloader;
