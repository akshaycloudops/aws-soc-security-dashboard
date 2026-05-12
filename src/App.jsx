import { useEffect, useState } from "react";
import { Shield, Activity } from "lucide-react";

function App() {
  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = () => {
      fetch("https://ffyl35mwgb.execute-api.ap-northeast-1.amazonaws.com/security")
        .then((res) => res.json())
        .then((data) => {
          const parsed =
            typeof data.body === "string"
              ? JSON.parse(data.body)
              : data;

          setApiData(parsed);
          setLoading(false);
        })
        .catch((err) => console.log(err));
    };

    fetchData();

    const interval = setInterval(fetchData, 5000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div
        style={{
          height: "100vh",
          background: "#050816",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          fontSize: "32px",
          fontWeight: "bold",
        }}
      >
        Initializing Security Systems...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 bg-[#111118] border-r border-gray-800 flex flex-col">
        <div className="p-5 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6" />
            </div>

            <div>
              <h1 className="font-bold text-2xl">AWS SOC</h1>
              <p className="text-xs text-gray-400">
                SECURITY CENTER
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <div className="bg-blue-600/10 text-blue-400 px-4 py-3 rounded-xl flex items-center gap-3 font-medium">
            <Activity className="w-5 h-5" />
            Overview
          </div>

          {[
            "Threat Map",
            "Incidents",
            "Firewall",
            "Analytics",
            "Compliance",
            "Reports",
            "Settings",
          ].map((item) => (
            <div
              key={item}
              className="px-4 py-3 hover:bg-white/5 rounded-xl text-gray-300 hover:text-white cursor-pointer transition-colors"
            >
              {item}
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-800">
          <div className="bg-[#1a1a24] rounded-3xl p-5 text-center">
            <div className="text-green-400 text-sm font-medium">
              SECURE
            </div>

            <div className="text-6xl font-bold text-green-400 my-2">
              92
            </div>

            <div className="text-xs text-gray-400">
              All systems are protected
            </div>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-[#111118] border-b border-gray-800 px-8 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-semibold">
              Security Operations Dashboard
            </h2>

            <p className="text-gray-400 text-sm">
              Real-time threat detection and monitoring across your AWS infrastructure
            </p>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <div>May 20, 2025 • 12:45:30 PM</div>

            <div className="flex items-center gap-2 bg-emerald-900/40 px-4 py-2 rounded-2xl">
              <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
              Production
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 p-6 overflow-auto">
          {/* Metric Cards */}
          <div className="grid grid-cols-5 gap-4 mb-6">
            <MetricCard
              title="THREAT EVENTS"
              value={apiData?.threats || "--"}
              change="+14%"
              color="red"
              icon="⚠️"
            />

            <MetricCard
              title="BLOCKED ATTACKS"
              value={apiData?.blocked || "--"}
              change="Active"
              color="blue"
              icon="🛡️"
            />

            <MetricCard
              title="FAILED LOGINS"
              value={apiData?.failedLogins || "--"}
              change="+7%"
              color="yellow"
              icon="🔒"
            />

            <MetricCard
              title="PROTECTED SERVERS"
              value={apiData?.protectedServers || "--"}
              change="Operational"
              color="green"
              icon="🖥️"
            />

            <MetricCard
              title="GLOBAL REQUESTS"
              value={apiData?.requests || "--"}
              change="Monitored"
              color="purple"
              icon="🌍"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-7 bg-[#111118] border border-gray-800 rounded-3xl p-6">
              <div className="flex justify-between mb-4">
                <h3 className="font-semibold">
                  THREAT ACTIVITY OVER TIME
                </h3>

                <span className="text-gray-400 text-sm">
                  Last 6 Hours
                </span>
              </div>

              <div className="h-52 bg-gradient-to-t from-blue-950 to-purple-950/30 rounded-2xl flex items-end gap-1 px-4 pb-6 overflow-hidden">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-gradient-to-t from-blue-400 to-purple-500 rounded-t w-2.5"
                    style={{
                      height: `${45 + Math.random() * 55}%`,
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="col-span-5 bg-[#111118] border border-gray-800 rounded-3xl p-6">
              <h3 className="font-semibold mb-4">
                LIVE THREAT MAP
              </h3>

              <div className="relative bg-[#0a0a0f] h-80 rounded-2xl overflow-hidden border border-gray-700 flex items-center justify-center">
                <div className="text-[180px] opacity-10">
                  🌍
                </div>

                <div className="absolute top-[38%] left-[28%] w-6 h-6 bg-red-500 rounded-full animate-ping opacity-70"></div>
                <div className="absolute top-[38%] left-[28%] w-3 h-3 bg-red-500 rounded-full"></div>

                <div className="absolute top-[52%] left-[62%] w-5 h-5 bg-orange-500 rounded-full animate-ping opacity-70"></div>
                <div className="absolute top-[52%] left-[62%] w-3 h-3 bg-orange-500 rounded-full"></div>

                <div className="absolute top-[65%] left-[48%] w-4 h-4 bg-yellow-500 rounded-full animate-ping opacity-60"></div>
                <div className="absolute top-[65%] left-[48%] w-2 h-2 bg-yellow-500 rounded-full"></div>
              </div>
            </div>

            {/* Live Feed */}
            <div className="col-span-12">
              <div
                style={{
                  marginTop: "24px",
                  padding: "24px",
                  borderRadius: "30px",
                  background: "rgba(12,18,33,0.72)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  backdropFilter: "blur(24px)",
                }}
              >
                <h2
                  style={{
                    fontSize: "20px",
                    fontWeight: "600",
                    marginBottom: "10px",
                  }}
                >
                  Live Threat Feed
                </h2>

                {apiData?.incidents?.map((incident, index) => (
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "18px",
                      marginTop: "16px",
                      borderRadius: "18px",
                      background: "rgba(255,255,255,0.03)",
                    }}
                  >
                    <div>
                      <h3>{incident.type}</h3>

                      <p
                        style={{
                          color: "#8b949e",
                        }}
                      >
                        Source: {incident.source}
                      </p>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        gap: "14px",
                        alignItems: "center",
                      }}
                    >
                      <span
                        style={{
                          color:
                            incident.severity === "Critical"
                              ? "#ff3b5c"
                              : incident.severity === "High"
                              ? "#ff9f1a"
                              : "#00c2ff",
                        }}
                      >
                        {incident.severity}
                      </span>

                      <div
                        style={{
                          padding: "8px 16px",
                          borderRadius: "12px",
                          background:
                            incident.status === "Blocked"
                              ? "rgba(255,59,92,0.15)"
                              : "rgba(0,194,255,0.15)",
                          color:
                            incident.status === "Blocked"
                              ? "#ff3b5c"
                              : "#00c2ff",
                        }}
                      >
                        {incident.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, change, color, icon }) {
  const colors = {
    red: "text-red-400",
    blue: "text-blue-400",
    yellow: "text-yellow-400",
    green: "text-green-400",
    purple: "text-purple-400",
  };

  return (
    <div className="bg-[#111118] border border-gray-800 rounded-3xl p-5 hover:border-gray-600 transition-all">
      <div className="flex justify-between items-start">
        <div>
          <div className="text-xs uppercase tracking-widest text-gray-400">
            {title}
          </div>

          <div className="text-4xl font-bold mt-2">
            {value}
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div className="text-4xl">{icon}</div>

          <div
            style={{
              width: "12px",
              height: "12px",
              background: "#00ff95",
              borderRadius: "50%",
              marginTop: "12px",
              boxShadow: "0 0 20px #00ff95",
              animation: "pulse 1.5s infinite",
            }}
          />
        </div>
      </div>

      <div className={`text-sm mt-3 ${colors[color]}`}>
        {change}
      </div>
    </div>
  );
}

export default App;