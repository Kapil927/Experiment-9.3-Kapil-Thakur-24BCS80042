import React, { useEffect, useState } from "react";
import { simulateLoadBalancing } from "../utils/awsHelper";

export default function App() {
  const [server, setServer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    simulateLoadBalancing().then((res) => {
      setServer(res);
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-orange-50 via-white to-yellow-100 text-gray-700 px-6 py-10">
      <h1 className="text-4xl font-bold text-orange-700 mb-4">
        ☁️ AWS Load Balancing Simulation
      </h1>
      <p className="text-gray-600 mb-6">
        Traffic is automatically distributed across multiple EC2 instances.
      </p>

      {loading ? (
        <div className="text-orange-600 font-semibold animate-pulse">
          Connecting to AWS Load Balancer...
        </div>
      ) : (
        <div className="bg-white border border-orange-200 shadow-lg rounded-2xl p-6 w-96 text-center">
          <h2 className="text-xl font-bold text-orange-700 mb-2">Active Backend Instance</h2>
          <p className="text-gray-600 mb-2">Server ID: {server.id}</p>
          <p className="text-gray-600 mb-2">Region: {server.region}</p>
          <p className="text-green-600 font-semibold mb-2">Status: {server.status}</p>
          <p className="text-gray-500">Response Time: {server.latency}</p>
        </div>
      )}

      <div className="mt-10 text-center text-sm text-gray-500">
        <p>Developed by: <span className="font-semibold text-orange-700">Kapil Thakur</span></p>
        <p>UID: 24BCS80042 | Section: 625 | Group: A</p>
        <p>Under Guidance of: <span className="font-semibold text-orange-700">Mayank Sharma</span></p>
      </div>
    </div>
  );
}
