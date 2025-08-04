import React, { useState } from 'react';
import { QrCode, Camera, CheckCircle, XCircle } from 'lucide-react';
// import QrReader from 'react-qr-reader'; // Optional QR scanner

const ScanPage = () => {
  const [activeSection, setActiveSection] = useState('registration');
  const [showCamera, setShowCamera] = useState(false);
  const [manualEntry, setManualEntry] = useState('');
  const [scannedCount, setScannedCount] = useState(0);
  const [recentScans, setRecentScans] = useState([]);

  const sections = [
    { id: 'registration', name: 'Registration', count: 245 },
    { id: 'lunch', name: 'Lunch', count: 189 },
    { id: 'dinner', name: 'Dinner', count: 156 },
    { id: 'certificates', name: 'Certificates', count: 98 }
  ];

  const handleScan = (data) => {
    if (data) {
      setScannedCount(prev => prev + 1);
      setRecentScans(prev => [
        {
          id: Date.now(),
          name: data.split(':')[0] || 'Student',
          studentId: data.split(':')[1] || 'Unknown',
          time: new Date().toLocaleTimeString(),
          section: activeSection,
          status: 'success',
        },
        ...prev.slice(0, 3),
      ]);
    }
  };

  const handleError = (err) => {
    console.error(err);
  };

  const handleManualSubmit = () => {
    if (!manualEntry.trim()) return;
    setScannedCount(prev => prev + 1);
    setRecentScans(prev => [
      {
        id: Date.now(),
        name: manualEntry,
        studentId: 'Manual',
        time: new Date().toLocaleTimeString(),
        section: activeSection,
        status: 'success',
      },
      ...prev.slice(0, 3),
    ]);
    setManualEntry('');
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Scan Management</h1>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Total Scans:</span>
          <span className="text-lg font-bold text-blue-600">{scannedCount}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT SIDE */}
        <div className="lg:col-span-2">
          {/* Section Select */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Section</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`p-4 rounded-md border transition-colors ${
                    activeSection === section.id
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="text-center">
                    <div className="font-medium">{section.name}</div>
                    <div className="text-sm text-gray-600">{section.count} scanned</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* QR or Manual Scanner */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="text-center mb-6">
              {showCamera ? (
                <div className="mx-auto w-full max-w-xs">
                  {/* <QrReader
                    delay={300}
                    onError={handleError}
                    onScan={handleScan}
                    style={{ width: '100%' }}
                  /> */}
                  <div className="w-full text-gray-500 text-sm">[QR Camera Placeholder]</div>
                </div>
              ) : (
                <div className="mx-auto w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                  <QrCode className="w-16 h-16 text-gray-400" />
                </div>
              )}

              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Scanning for {sections.find(s => s.id === activeSection)?.name}
              </h3>
              <p className="text-gray-600">Position the QR code within the frame to scan</p>
            </div>

            <div className="flex flex-col md:flex-row justify-center gap-4">
              <button
                onClick={() => setShowCamera(prev => !prev)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md flex items-center gap-2"
              >
                <Camera className="w-5 h-5" />
                {showCamera ? 'Stop Camera' : 'Start Camera'}
              </button>

              <div className="flex gap-2 items-center">
                <input
                  type="text"
                  placeholder="Enter Student Name"
                  value={manualEntry}
                  onChange={(e) => setManualEntry(e.target.value)}
                  className="border px-4 py-2 rounded-md"
                />
                <button
                  onClick={handleManualSubmit}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md"
                >
                  Manual Entry
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-6">
          {/* Recent Scans */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Scans</h3>
            <div className="space-y-3">
              {recentScans.map((scan) => (
                <div key={scan.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-md">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    scan.status === 'success' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {scan.status === 'success' ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{scan.name}</div>
                    <div className="text-sm text-gray-600">
                      {scan.studentId} • {scan.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Scan Statistics</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Successful Scans</span>
                <span className="font-medium text-green-600">
                  {recentScans.filter(r => r.status === 'success').length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Failed Scans</span>
                <span className="font-medium text-red-600">
                  {recentScans.filter(r => r.status !== 'success').length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Success Rate</span>
                <span className="font-medium text-blue-600">
                  {recentScans.length > 0
                    ? `${(
                        (recentScans.filter(r => r.status === 'success').length /
                          recentScans.length) *
                        100
                      ).toFixed(1)}%`
                    : '0%'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScanPage;
