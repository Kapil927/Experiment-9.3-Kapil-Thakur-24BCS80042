import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Cloud, Server, Cpu, Activity } from "lucide-react";
import { motion } from "framer-motion";

export default function App() {
  const [data, setData] = useState([]);
  const [requests, setRequests] = useState(240);
  const [latency, setLatency] = useState(120);
  const [cpu, setCpu] = useState(45);
  const [health, setHealth] = useState("Healthy");

  // Live random data simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        const next = {
          time: new Date().toLocaleTimeString().split(" ")[0],
          value: Math.floor(50 + Math.random() * 60),
        };
        const updated = [...prev, next];
        if (updated.length > 20) updated.shift();
        return updated;
      });

      setRequests((r) => Math.max(150, Math.min(500, r + (Math.random() * 50 - 25))));
      setLatency((l) => Math.max(60, Math.min(250, l + (Math.random() * 40 - 20))));
      setCpu((c) => Math.max(25, Math.min(90, c + (Math.random() * 10 - 5))));
      setHealth(cpu > 80 ? "Degraded" : "Healthy");
    }, 1500);
    return () => clearInterval(interval);
  }, [cpu]);

  return (
    <div className="h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 p-4 overflow-hidden">
      <div className="h-full max-w-7xl mx-auto flex flex-col">
        {/* Header */}
        <motion.div
          className="text-center mb-4 flex-shrink-0"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-2xl font-bold text-white mb-1">
            ☁️ AWS Load Balancer Monitoring
          </h1>
          <p className="text-slate-400 text-sm">
            Real-Time Metrics for EC2 Instances & Application Load Balancer
          </p>
        </motion.div>

        {/* Developer Info */}
        <motion.div
          className="mb-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-3 text-center text-xs text-slate-300 flex-shrink-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                <svg className="w-2 h-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <span className="text-white font-medium">Kapil Thakur</span>
            </div>
            
            <div className="flex items-center gap-2">
              <svg className="w-3 h-3 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
              <span className="text-cyan-300 font-mono">24BCS80042</span>
            </div>
            
            <div className="flex items-center gap-2">
              <svg className="w-3 h-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="text-purple-300">
                Mentor: <span className="font-medium text-white">Mayank Sharma</span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <svg className="w-3 h-3 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <span className="text-green-300">Section 625 • Group A</span>
            </div>
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="flex-1 grid grid-cols-3 gap-4 mb-4 min-h-0">
          {/* Stats Cards - Left Column */}
          <div className="space-y-4">
            <motion.div
              className="bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/20 shadow-xl flex items-center gap-3 h-24"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
                <Server size={20} color="#38bdf8" />
              </div>
              <div>
                <p className="text-gray-400 text-xs">Active Requests</p>
                <h2 className="text-2xl font-bold text-white">{requests.toFixed(0)}</h2>
                <p className="text-blue-400 text-xs">per second</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/20 shadow-xl flex items-center gap-3 h-24"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center">
                <Activity size={20} color="#facc15" />
              </div>
              <div>
                <p className="text-gray-400 text-xs">Avg Latency</p>
                <h2 className="text-2xl font-bold text-white">{latency.toFixed(0)} ms</h2>
                <p className="text-amber-400 text-xs">response time</p>
              </div>
            </motion.div>

            <motion.div
              className="bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/20 shadow-xl flex items-center gap-3 h-24"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center">
                <Cpu size={20} color="#34d399" />
              </div>
              <div>
                <p className="text-gray-400 text-xs">CPU Utilization</p>
                <h2 className="text-2xl font-bold text-white">{cpu.toFixed(0)}%</h2>
                <p className="text-green-400 text-xs">EC2 instances</p>
              </div>
            </motion.div>

            <motion.div
              className={`bg-white/10 backdrop-blur-xl p-4 rounded-2xl border shadow-xl flex items-center gap-3 h-24 ${
                health === "Healthy" ? "border-green-500/30" : "border-red-500/30"
              }`}
              whileHover={{ scale: 1.02 }}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                health === "Healthy" ? "bg-green-500/20" : "bg-red-500/20"
              }`}>
                <Cloud size={20} color={health === "Healthy" ? "#34d399" : "#f87171"} />
              </div>
              <div>
                <p className="text-gray-400 text-xs">System Health</p>
                <h2 className={`text-2xl font-bold ${
                  health === "Healthy" ? "text-green-400" : "text-red-400"
                }`}>
                  {health}
                </h2>
                <p className={`text-xs ${
                  health === "Healthy" ? "text-green-400" : "text-red-400"
                }`}>
                  {health === "Healthy" ? "All systems normal" : "Performance degraded"}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Live Graph - Middle & Right Columns */}
          <div className="col-span-2 bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/20 shadow-xl flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                <span className="text-sm">📈</span>
              </div>
              <h3 className="font-semibold text-white text-sm">Live Request Rate</h3>
              <span className="text-xs text-cyan-300 bg-cyan-500/20 px-1.5 py-0.5 rounded-full">Real-time</span>
            </div>
            
            <div className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <XAxis 
                    dataKey="time" 
                    stroke="#94a3b8"
                    fontSize={10}
                  />
                  <YAxis 
                    stroke="#94a3b8"
                    fontSize={10}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #334155",
                      color: "white",
                      fontSize: '12px',
                      borderRadius: '8px'
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#38bdf8"
                    strokeWidth={2}
                    dot={false}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            
            <div className="flex items-center justify-between mt-2 text-xs text-slate-400">
              <span>Requests per second</span>
              <span>Last updated: {new Date().toLocaleTimeString()}</span>
            </div>
          </div>
        </div>

        {/* Additional Metrics */}
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-xl flex-shrink-0">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <span className="text-sm">⚡</span>
            </div>
            <h3 className="font-semibold text-white text-sm">Performance Metrics</h3>
          </div>
          
          <div className="grid grid-cols-4 gap-3 text-center">
            <div className="bg-white/5 p-3 rounded-xl border border-white/10">
              <div className="text-blue-400 text-lg font-bold">99.95%</div>
              <div className="text-xs text-slate-400">Uptime</div>
            </div>
            <div className="bg-white/5 p-3 rounded-xl border border-white/10">
              <div className="text-green-400 text-lg font-bold">2.3M</div>
              <div className="text-xs text-slate-400">Total Requests</div>
            </div>
            <div className="bg-white/5 p-3 rounded-xl border border-white/10">
              <div className="text-amber-400 text-lg font-bold">45ms</div>
              <div className="text-xs text-slate-400">P95 Latency</div>
            </div>
            <div className="bg-white/5 p-3 rounded-xl border border-white/10">
              <div className="text-cyan-400 text-lg font-bold">8</div>
              <div className="text-xs text-slate-400">Healthy Instances</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}