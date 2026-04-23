"use client";

import { useState, useEffect } from "react";
import { apiService } from "@/lib/api-service";

export default function AdminTestPage() {
  const [testResult, setTestResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const testBackend = async () => {
    setLoading(true);
    setTestResult(null);
    
    try {
      const response = await apiService.testConnection();
      setTestResult(response);
      console.log('Backend test result:', response);
    } catch (error) {
      setTestResult({
        success: false,
        message: error instanceof Error ? error.message : 'Unknown error',
        error: error
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    testBackend();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Backend API Test</h1>
        
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Connection Test</h2>
          
          <button
            onClick={testBackend}
            disabled={loading}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:bg-gray-400"
          >
            {loading ? 'Testing...' : 'Test Backend Connection'}
          </button>
        </div>

        {testResult && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Test Result</h2>
            
            <div className={`p-4 rounded ${testResult.success ? 'bg-green-100' : 'bg-red-100'}`}>
              <div className="font-semibold mb-2">
                Status: {testResult.success ? '✅ Success' : '❌ Failed'}
              </div>
              
              <div className="mb-2">
                <strong>Message:</strong> {testResult.message}
              </div>
              
              {testResult.data && (
                <div className="mt-4">
                  <h3 className="font-semibold mb-2">Response Data:</h3>
                  <pre className="bg-gray-100 p-3 rounded text-sm overflow-auto">
                    {JSON.stringify(testResult.data, null, 2)}
                  </pre>
                </div>
              )}
              
              {testResult.error && (
                <div className="mt-4">
                  <h3 className="font-semibold mb-2">Error Details:</h3>
                  <pre className="bg-red-100 p-3 rounded text-sm overflow-auto">
                    {testResult.error instanceof Error ? testResult.error.stack : String(testResult.error)}
                  </pre>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="bg-blue-50 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Debugging Information</h2>
          <div className="space-y-2 text-sm">
            <div><strong>Environment:</strong> {process.env.NODE_ENV}</div>
            <div><strong>API Base URL:</strong> {process.env.NODE_ENV === 'development' ? 'http://localhost/next-website/backend' : 'https://visaconsultantcanada.com/backend'}</div>
            <div><strong>Test Endpoint:</strong> /test</div>
            <div><strong>Full URL:</strong> {process.env.NODE_ENV === 'development' ? 'http://localhost/next-website/backend/test' : 'https://visaconsultantcanada.com/backend/test'}</div>
          </div>
        </div>

        <div className="mt-6">
          <a href="/admin/login" className="text-blue-500 hover:underline">
            ← Back to Login
          </a>
        </div>
      </div>
    </div>
  );
}
