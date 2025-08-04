import React, { useState, useRef } from 'react';
import { QrCode, Download, Eye, RefreshCw } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';

const QRGenerator = () => {
  const qrRef = useRef(null);
  const [selectedEvent, setSelectedEvent] = useState('Annual Tech Summit');
  const [selectedSection, setSelectedSection] = useState('Registration');
  const [previewURL, setPreviewURL] = useState('');

  const qrCodes = [
    { id: 1, event: 'Annual Tech Summit', section: 'Registration', generated: '2024-03-10', scans: 245, status: 'Active' },
    { id: 2, event: 'Annual Tech Summit', section: 'Lunch', generated: '2024-03-10', scans: 189, status: 'Active' },
    { id: 3, event: 'Annual Tech Summit', section: 'Dinner', generated: '2024-03-10', scans: 156, status: 'Active' },
    { id: 4, event: 'Innovation Workshop', section: 'Registration', generated: '2024-03-15', scans: 0, status: 'Inactive' }
  ];

  const handleGenerateQR = () => {
    const url = `https://yourdomain.com/event/${selectedEvent}/${selectedSection}`;
    setPreviewURL(url);
  };

  const handleDownload = () => {
    const canvas = qrRef.current && qrRef.current.querySelector('canvas');
    if (!canvas) return;
    const pngUrl = canvas.toDataURL('image/png');
    const downloadLink = document.createElement('a');
    downloadLink.href = pngUrl;
    downloadLink.download = `${selectedEvent}-${selectedSection}.png`;
    downloadLink.click();
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">QR Code Management</h1>
        <button onClick={handleGenerateQR} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2">
          <QrCode className="w-4 h-4" /> Generate QR Code
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Section */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Generated QR Codes</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Event & Section</th>
                    <th className="px-6 py-3">Generated</th>
                    <th className="px-6 py-3">Scans</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {qrCodes.map((qr) => (
                    <tr key={qr.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-medium text-gray-900">{qr.event}</div>
                          <div className="text-sm text-gray-500">{qr.section}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">{qr.generated}</td>
                      <td className="px-6 py-4 font-medium">{qr.scans}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          qr.status === 'Active'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {qr.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button className="text-blue-600 hover:text-blue-800"><Eye className="w-4 h-4" /></button>
                          <button className="text-green-600 hover:text-green-800"><Download className="w-4 h-4" /></button>
                          <button className="text-gray-600 hover:text-gray-800"><RefreshCw className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="space-y-6">
          {/* QR Preview */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">QR Code Preview</h3>
            <div className="flex justify-center" ref={qrRef}>
              {previewURL ? (
                <QRCodeCanvas value={previewURL} size={160} />
              ) : (
                <div className="w-40 h-40 bg-gray-100 flex items-center justify-center text-gray-400 rounded-md mb-4">QR Preview</div>
              )}
            </div>
            <p className="text-sm text-center text-gray-600 mt-4">{selectedSection} - {selectedEvent}</p>
            <div className="flex gap-2 mt-4">
              <button onClick={handleDownload} className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 py-2 rounded-md text-sm font-medium">Download</button>
              <button className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 py-2 rounded-md text-sm font-medium">Print</button>
            </div>
          </div>

          {/* Generate New QR Code */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Generate New QR Code</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Event</label>
                <select value={selectedEvent} onChange={(e) => setSelectedEvent(e.target.value)} className="w-full border border-gray-300 rounded-md px-3 py-2">
                  <option>Annual Tech Summit</option>
                  <option>Innovation Workshop</option>
                  <option>Leadership Conference</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Section</label>
                <select value={selectedSection} onChange={(e) => setSelectedSection(e.target.value)} className="w-full border border-gray-300 rounded-md px-3 py-2">
                  <option>Registration</option>
                  <option>Lunch</option>
                  <option>Dinner</option>
                  <option>Certificates</option>
                </select>
              </div>
              <button onClick={handleGenerateQR} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-medium">Generate QR Code</button>
            </div>
          </div>

          {/* QR Stats */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">QR Statistics</h3>
            <div className="space-y-3">
              <div className="flex justify-between"><span className="text-gray-600">Total QR Codes</span><span className="font-medium text-gray-900">4</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Active Codes</span><span className="font-medium text-green-600">3</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Total Scans</span><span className="font-medium text-blue-600">590</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRGenerator;
