import React, { useState, useEffect } from 'react';
import { 
  Shield, Activity, Eye, AlertTriangle, 
  BarChart2, Settings, User, Menu, X, LogOut, 
  Lock, Cpu, Upload, Search, Info, Camera, 
  Terminal, Globe, Zap, Server, Wifi, FileWarning,
  AlertOctagon, Archive
} from 'lucide-react';
import { 
  Page, UserRole, ThemeMode, Alert as AlertType
} from './types';
import { 
  MOCK_ALERTS, MOCK_LOGS, CHART_DATA_ACCURACY, CHART_DATA_THREATS, MOCK_CAMERAS, MOCK_MODELS, THEME_COLORS, MOCK_EVIDENCE 
} from './constants';
import { CyberButton, CyberCard, StatMetric, ScanLine, CyberBadge, CyberProgressBar, TerminalLog, RoleBadge, DraggableCameraPreview, ExplainableVerdictCard, ThreatRiskMeter, EvidenceTimeline } from './components/CyberUI';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend } from 'recharts';

// --- Configuration ---

// Define which pages are accessible by which role
const ROLE_ACCESS: Record<UserRole, Page[]> = {
  [UserRole.PUBLIC]: [Page.DASHBOARD, Page.MEDIA_UPLOAD, Page.ABOUT], // Limited Dashboard
  [UserRole.ANALYST]: [Page.DASHBOARD, Page.MEDIA_UPLOAD, Page.AI_INSIGHTS, Page.ANALYTICS, Page.LIVE_STREAM, Page.ABOUT, Page.EVIDENCE_VAULT],
  [UserRole.OPERATOR]: [Page.DASHBOARD, Page.LIVE_STREAM, Page.ALERTS, Page.MEDIA_UPLOAD, Page.ABOUT, Page.EVIDENCE_VAULT],
  [UserRole.ADMIN]: [Page.DASHBOARD, Page.LIVE_STREAM, Page.MEDIA_UPLOAD, Page.AI_INSIGHTS, Page.ALERTS, Page.ANALYTICS, Page.SETTINGS, Page.ABOUT, Page.EVIDENCE_VAULT]
};

// Helper to map severity to risk score for demo
const getSeverityScore = (severity: string) => {
    switch(severity) {
        case 'CRITICAL': return 90;
        case 'WARNING': return 50;
        case 'INFO': return 20;
        default: return 0;
    }
};

// --- Sub-Components (Pages) ---

const LandingPage: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden flex flex-col font-sans">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,#00FF9C_0%,transparent_70%)] blur-[120px]"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.8)_2px,transparent_2px),linear-gradient(90deg,rgba(0,0,0,0.8)_2px,transparent_2px)] bg-[size:40px_40px] opacity-20"></div>

      <nav className="relative z-10 flex justify-between items-center p-6 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Shield className="w-8 h-8 text-neon-green" />
          <span className="text-2xl font-bold tracking-widest text-white">SATYA NETRA</span>
        </div>
        <div className="hidden md:flex gap-6 text-sm font-mono text-gray-400">
          <span className="hover:text-neon-green cursor-pointer">FEATURES</span>
          <span className="hover:text-neon-green cursor-pointer">TECHNOLOGY</span>
          <span className="hover:text-neon-green cursor-pointer">ABOUT</span>
        </div>
        <CyberButton themeMode={ThemeMode.GREEN} onClick={onStart} variant="outline">Login System</CyberButton>
      </nav>

      <main className="flex-1 flex flex-col justify-center items-center text-center px-4 relative z-10">
        <div className="mb-6 relative">
             <div className="absolute -inset-4 bg-neon-green/20 blur-xl rounded-full animate-pulse"></div>
             <Eye className="w-24 h-24 text-neon-green relative z-10 animate-pulse-fast" />
        </div>
        <h1 className="text-6xl md:text-8xl font-bold mb-4 tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-600">
          TRUTH VISION
        </h1>
        <p className="text-xl md:text-2xl text-neon-green font-mono mb-8">
          AI-POWERED DIGITAL FORENSICS & SURVEILLANCE
        </p>
        <p className="max-w-2xl text-gray-400 mb-10">
          Advanced deepfake detection, real-time face analysis, and threat neutralization for the modern web. Defense-grade security for everyone.
        </p>
        
        <div className="flex flex-col md:flex-row gap-6">
          <CyberButton themeMode={ThemeMode.GREEN} onClick={onStart} className="text-xl px-12 py-4">
            INITIATE SYSTEM
          </CyberButton>
        </div>
      </main>
      
      <footer className="p-6 text-center text-gray-600 text-xs font-mono border-t border-white/5 relative z-10">
        SYSTEM STATUS: ONLINE | SERVER: ASIA-SOUTH-1 | LATENCY: 12ms
      </footer>
    </div>
  );
};

const AuthPage: React.FC<{ onLogin: (role: UserRole) => void }> = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.ANALYST);
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
        onLogin(selectedRole);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#00FF9C_0%,transparent_50%)] opacity-5"></div>
        <CyberCard themeMode={ThemeMode.GREEN} className="w-full max-w-md border-t-4 border-t-neon-green">
            <div className="text-center mb-8">
                <Shield className="w-12 h-12 text-neon-green mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-white mb-2">ACCESS CONTROL</h2>
                <p className="text-gray-400 text-sm">Satya Netra Secure Gateway</p>
            </div>

            <div className="space-y-6">
                <div>
                    <label className="text-xs text-neon-green font-mono mb-2 block">USER IDENTITY</label>
                    <input type="text" value="demo.user@satyanetra.ai" readOnly className="w-full bg-black/50 border border-white/10 p-3 text-white font-mono focus:border-neon-green outline-none" />
                </div>
                <div>
                     <label className="text-xs text-neon-green font-mono mb-2 block">SELECT ROLE (SIMULATION)</label>
                     <select 
                        value={selectedRole}
                        onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                        className="w-full bg-black/50 border border-white/10 p-3 text-white font-mono focus:border-neon-green outline-none"
                    >
                        {Object.values(UserRole).map(role => (
                            <option key={role} value={role}>{role}</option>
                        ))}
                     </select>
                </div>

                <CyberButton 
                    themeMode={ThemeMode.GREEN} 
                    onClick={handleLogin} 
                    className="w-full justify-center py-4"
                >
                    {loading ? 'AUTHENTICATING...' : 'ESTABLISH LINK'}
                </CyberButton>
            </div>
        </CyberCard>
    </div>
  );
};

// --- Main App Logic & Components ---

function App() {
  const [currentPage, setCurrentPage] = useState<Page>(Page.LANDING);
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [themeMode, setThemeMode] = useState<ThemeMode>(ThemeMode.GREEN);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [accessDeniedModal, setAccessDeniedModal] = useState(false);
  const [showOpCam, setShowOpCam] = useState(true);

  // Styling helper
  const colors = THEME_COLORS[themeMode];

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    setCurrentPage(Page.DASHBOARD);
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentPage(Page.LANDING);
  };

  // Check if current user has access to a page
  const hasAccess = (page: Page) => {
      if (!userRole) return false;
      return ROLE_ACCESS[userRole].includes(page);
  };

  const NavItem = ({ page, icon: Icon, label }: { page: Page; icon: any; label: string }) => {
    const accessible = hasAccess(page);
    // Don't even show if user is public and item is Evidence Vault, etc.
    if (page === Page.EVIDENCE_VAULT && userRole === UserRole.PUBLIC) return null;

    return (
        <button
        onClick={() => {
            if (accessible) setCurrentPage(page);
            else setAccessDeniedModal(true);
        }}
        className={`w-full flex items-center gap-4 p-3 mb-1 rounded-r-lg transition-all border-l-2 group relative
            ${currentPage === page 
                ? `${colors.bg} ${colors.text} ${colors.border}` 
                : accessible 
                    ? 'border-transparent text-gray-500 hover:text-white hover:bg-white/5' 
                    : 'border-transparent text-gray-700 cursor-not-allowed opacity-50'
            }`}
        >
        {accessible ? <Icon className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
        <span className={`font-mono text-sm tracking-wide ${!isSidebarOpen && 'hidden'}`}>{label}</span>
        
        {!accessible && isSidebarOpen && (
            <span className="ml-auto text-[10px] text-red-900 font-bold px-1 border border-red-900 rounded">LOCKED</span>
        )}
        </button>
    );
  };

  // --- COMPONENT: PUBLIC DASHBOARD ---
  const PublicDashboard = () => (
      <div className="flex flex-col items-center justify-center h-full max-w-4xl mx-auto space-y-8 animate-in fade-in">
          <CyberCard themeMode={themeMode} className="w-full text-center py-12">
              <Shield className="w-24 h-24 mx-auto text-gray-600 mb-6" />
              <h2 className="text-3xl font-bold text-white mb-2">PUBLIC ACCESS MODE</h2>
              <p className="text-gray-400 max-w-lg mx-auto mb-8">
                  You are viewing the system with limited privileges. Advanced real-time monitoring, alerts, and forensics are restricted to authorized personnel.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto text-left">
                  <div className="p-4 bg-white/5 border border-white/10 rounded opacity-50">
                      <h3 className="font-bold text-gray-500 mb-1">Live Monitoring</h3>
                      <p className="text-xs text-gray-600">Restricted to Operators</p>
                  </div>
                  <div className="p-4 bg-white/5 border border-white/10 rounded">
                      <h3 className="font-bold text-white mb-1">Media Check</h3>
                      <p className="text-xs text-gray-400">Basic Image Scan Available</p>
                  </div>
                  <div className="p-4 bg-white/5 border border-white/10 rounded opacity-50">
                      <h3 className="font-bold text-gray-500 mb-1">System Alerts</h3>
                      <p className="text-xs text-gray-600">Restricted to Admin/Ops</p>
                  </div>
              </div>
          </CyberCard>
          
          <div className="grid grid-cols-2 gap-6 w-full">
              <CyberCard themeMode={themeMode} title="SYSTEM STATUS">
                   <div className="flex items-center gap-4">
                       <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                       <span className="font-mono text-xl">OPERATIONAL</span>
                   </div>
              </CyberCard>
              <CyberCard themeMode={themeMode} title="GLOBAL THREAT LEVEL" className="flex items-center justify-center">
                   {/* RBAC: Public sees limited gauge */}
                   <ThreatRiskMeter score={88} role={userRole!} />
              </CyberCard>
          </div>
      </div>
  );

  // --- VIEW: DASHBOARD (PRO) ---
  const DashboardView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in duration-500">
      
      {/* Top Stats Row */}
      <CyberCard themeMode={themeMode} title="NETWORK HEALTH" className="lg:col-span-1">
         <div className="space-y-4">
            <div className="flex justify-between items-center">
                <StatMetric themeMode={themeMode} label="Active Nodes" value="42" />
                <Wifi className={`w-6 h-6 ${colors.text} animate-pulse`} />
            </div>
            <CyberProgressBar value={88} max={100} themeMode={themeMode} label="System Load" />
            <div className="grid grid-cols-2 gap-2 mt-4">
                <CyberBadge label="ENCRYPTION: ON" status="active" />
                <CyberBadge label="FIREWALL: ON" status="active" />
            </div>
         </div>
      </CyberCard>
      
      {/* NEW: Threat Assessment Card */}
      <CyberCard themeMode={themeMode} title="THREAT ASSESSMENT" className="lg:col-span-1 flex items-center justify-center">
            <ThreatRiskMeter score={92} role={userRole!} />
      </CyberCard>

      <CyberCard themeMode={themeMode} title="GLOBAL THREAT MAP" className="lg:col-span-2 min-h-[300px] flex items-center justify-center relative p-0 overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover bg-center opacity-20 invert"></div>
         <div className="relative z-10 w-full h-full p-4 pointer-events-none">
            <div className={`absolute top-1/3 left-1/4 w-2 h-2 ${themeMode === 'amber' ? 'bg-amber-500' : 'bg-red-500'} rounded-full animate-ping`}></div>
            <div className={`absolute top-1/2 left-2/3 w-2 h-2 ${themeMode === 'amber' ? 'bg-amber-500' : 'bg-red-500'} rounded-full animate-ping delay-700`}></div>
            <div className={`absolute bottom-1/3 left-1/2 w-2 h-2 bg-neon-green rounded-full shadow-[0_0_10px_#00FF9C]`}></div>
         </div>
         <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur px-2 py-1 rounded text-[10px] font-mono text-gray-400 border border-white/10">
             LAT: 28.6139° N <br/> LON: 77.2090° E
         </div>
      </CyberCard>

      <CyberCard themeMode={themeMode} title="LIVE TERMINAL" className="lg:col-span-1 bg-black/40">
         <TerminalLog logs={[
             "Initializing neural core...",
             "Connecting to secure gateway...",
             "Scanning Stream A for anomalies...",
             "Threat detected: ID #9921",
             "Logging event to database...",
             "Updating heuristics model..."
         ]} />
      </CyberCard>

      {/* Middle Charts */}
      <CyberCard themeMode={themeMode} title="DETECTION CONFIDENCE" className="lg:col-span-1 h-[350px]">
         <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={CHART_DATA_ACCURACY}>
                <defs>
                    <linearGradient id="colorAcc" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={colors.primary} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={colors.primary} stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="time" stroke="#666" tick={{fill: '#666', fontSize: 10}} />
                <YAxis stroke="#666" tick={{fill: '#666', fontSize: 10}} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#050505', border: `1px solid ${colors.primary}`, color: '#fff' }}
                    itemStyle={{ color: colors.primary }}
                />
                <Area type="monotone" dataKey="accuracy" stroke={colors.primary} strokeWidth={2} fillOpacity={1} fill="url(#colorAcc)" />
            </AreaChart>
         </ResponsiveContainer>
      </CyberCard>

      <CyberCard themeMode={themeMode} title="RECENT ALERTS" className="lg:col-span-2 h-[350px]">
         <div className="overflow-y-auto max-h-[250px] space-y-2 pr-2 custom-scrollbar">
             {MOCK_ALERTS.map(alert => (
                 <div key={alert.id} className="flex items-center justify-between p-3 bg-white/5 border-l-2 border-transparent hover:border-l-neon-green transition-all">
                     <div className="flex items-center gap-3">
                         <div className={`p-2 rounded-full ${alert.severity === 'CRITICAL' ? 'bg-red-500/20 text-red-500' : alert.severity === 'WARNING' ? 'bg-amber-500/20 text-amber-500' : 'bg-blue-500/20 text-blue-500'}`}>
                             <AlertTriangle size={14} />
                         </div>
                         <div>
                             <div className="text-xs font-bold text-white">{alert.message}</div>
                             <div className="text-[10px] text-gray-500">{alert.location} • {alert.timestamp}</div>
                         </div>
                     </div>
                     {/* Updated to use Risk Meter Pill */}
                     <ThreatRiskMeter score={getSeverityScore(alert.severity)} role={userRole!} variant="pill" showLabel={false} />
                 </div>
             ))}
         </div>
         <div className="mt-4 flex justify-end">
            {/* Action restricted to Operator/Admin */}
             <CyberButton 
                themeMode={themeMode} 
                variant="outline" 
                className="text-xs py-1"
                locked={userRole === UserRole.ANALYST || userRole === UserRole.PUBLIC}
                tooltip="Requires Operator or Admin privileges"
            >
                 MANAGE ALERTS
             </CyberButton>
         </div>
      </CyberCard>
    </div>
  );

  // --- VIEW: LIVE STREAM ---
  const LiveStreamView = () => (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-full relative">
        {/* Stream Header for Threat Level */}
        <div className="lg:col-span-4 bg-black/40 border border-white/5 p-4 flex justify-between items-center rounded backdrop-blur">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="font-bold text-white tracking-widest">LIVE SURVEILLANCE FEED</span>
                </div>
                <div className="h-6 w-[1px] bg-white/10"></div>
                <div className="text-xs text-gray-400 font-mono">
                    ACTIVE STREAMS: 4/4 | BANDWIDTH: 450Mbps
                </div>
            </div>
            
            {/* Added Threat Meter to Header */}
            <div className="flex items-center gap-4">
                 <span className="text-xs font-mono text-gray-500 uppercase">Sector Threat Assessment</span>
                 <ThreatRiskMeter score={89} role={userRole!} variant="pill" />
            </div>
        </div>

        {/* Main Feed Area */}
        <div className="lg:col-span-3 flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4 h-[600px]">
                {/* Cameras */}
                {[
                    { id: 'LOBBY', status: 'LIVE', type: 'FAKE', conf: 98.2, img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop' },
                    { id: 'SERVER', status: 'LIVE', type: 'REAL', conf: 99.8, img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop' },
                    { id: 'STREET', status: 'OFFLINE', type: null, conf: 0, img: null },
                    { id: 'OFFICE', status: 'LIVE', type: null, conf: 0, img: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop' }
                ].map((cam, idx) => (
                    <CyberCard key={idx} themeMode={themeMode} className="relative bg-black flex items-center justify-center overflow-hidden p-0 border-0 group" noPadding>
                        {cam.img ? (
                            <img src={cam.img} alt={`Stream ${idx}`} className={`absolute inset-0 w-full h-full object-cover ${cam.status === 'OFFLINE' ? 'grayscale opacity-20' : 'opacity-60'}`} />
                        ) : (
                             <div className="absolute inset-0 flex items-center justify-center text-gray-600 font-mono text-sm"><span className="animate-pulse">NO SIGNAL</span></div>
                        )}
                        
                        {cam.status === 'LIVE' && <ScanLine themeMode={themeMode} />}
                        
                        <div className="absolute top-4 left-4 bg-black/60 px-2 py-1 rounded text-xs font-bold flex items-center gap-2">
                             <div className={`w-2 h-2 rounded-full ${cam.status === 'LIVE' ? (cam.type === 'FAKE' ? 'bg-red-500 animate-pulse' : 'bg-emerald-500 animate-pulse') : 'bg-gray-500'}`}></div> 
                             <span className={cam.status === 'LIVE' ? (cam.type === 'FAKE' ? 'text-red-500' : 'text-emerald-500') : 'text-gray-500'}>
                                {cam.status} - {cam.id}
                             </span>
                        </div>

                        {cam.type && (
                            <div className={`absolute top-[30%] left-[40%] w-[100px] h-[100px] border-2 ${cam.type === 'FAKE' ? 'border-red-500 shadow-[0_0_20px_rgba(255,0,0,0.5)]' : 'border-emerald-500'}`}>
                                <div className={`absolute -top-6 left-0 ${cam.type === 'FAKE' ? 'bg-red-500 text-black' : 'text-emerald-500'} text-xs font-bold px-1`}>
                                    {cam.type} ({cam.conf}%)
                                </div>
                            </div>
                        )}
                    </CyberCard>
                ))}
            </div>
        </div>

        {/* Sidebar Controls - LOCKED FOR ANALYSTS */}
        <div className="lg:col-span-1 flex flex-col gap-4">
             <CyberCard 
                themeMode={themeMode} 
                title="CAM CONTROL" 
                locked={userRole === UserRole.ANALYST} 
                lockedMessage="MONITOR ONLY"
            >
                <div className="grid grid-cols-2 gap-2 mb-4">
                    {MOCK_CAMERAS.map(cam => (
                        <div key={cam.id} className="p-2 bg-white/5 border border-white/10 rounded cursor-pointer hover:bg-white/10 text-center">
                            <div className="text-xs font-bold text-white mb-1">{cam.id}</div>
                            <CyberBadge label={cam.status} status={cam.status === 'ACTIVE' ? 'active' : 'warning'} />
                        </div>
                    ))}
                </div>
                <div className="space-y-2">
                    <CyberButton themeMode={themeMode} variant="outline" className="w-full text-xs">PAN / TILT</CyberButton>
                    <CyberButton themeMode={themeMode} variant="outline" className="w-full text-xs">ZOOM IN</CyberButton>
                    <CyberButton themeMode={themeMode} variant="danger" className="w-full text-xs">LOCKDOWN SECTOR</CyberButton>
                </div>
             </CyberCard>

             <ExplainableVerdictCard 
                themeMode={themeMode}
                verdict="FAKE"
                confidence={98.2}
                reason="Inconsistent blinking patterns and facial texture artifacts detected across multiple frames."
                factors={{ face: 85, temporal: 92, artifact: 10 }}
                isVisible={userRole !== UserRole.PUBLIC}
             />

             <CyberCard themeMode={themeMode} title="DETECTION FEED" className="flex-1">
                <div className="space-y-3 overflow-y-auto max-h-[300px] pr-1 custom-scrollbar">
                    {MOCK_LOGS.map((log, i) => (
                        <div key={log.id} className="flex flex-col border-b border-white/5 pb-2 last:border-0">
                            <div className="flex justify-between items-center mb-1">
                                <span className={`text-[10px] font-bold px-1 rounded ${log.confidence > 90 ? 'bg-red-500/20 text-red-500' : 'bg-amber-500/20 text-amber-500'}`}>
                                    {log.type.split('_')[1]}
                                </span>
                                <span className="text-[10px] text-gray-500">{log.timestamp}</span>
                            </div>
                            <div className="flex justify-between text-xs text-gray-400">
                                <span>{log.source}</span>
                                <span className={colors.text}>{log.confidence}% MATCH</span>
                            </div>
                        </div>
                    ))}
                </div>
             </CyberCard>
        </div>

        {/* Operator Cam Overlay */}
        {(userRole === UserRole.OPERATOR || userRole === UserRole.ADMIN) && showOpCam && (
            <DraggableCameraPreview themeMode={themeMode} onClose={() => setShowOpCam(false)} />
        )}
    </div>
  );

  // --- VIEW: EVIDENCE VAULT ---
  const EvidenceVaultView = () => (
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-full">
          <CyberCard themeMode={themeMode} title="EVIDENCE VAULT" className="lg:col-span-3">
              <div className="flex justify-between items-center mb-6">
                  <div className="text-gray-400 text-sm font-mono">
                      ARCHIVE: ENCRYPTED // RETENTION: 90 DAYS
                  </div>
                  <div className="flex gap-2">
                       <CyberButton themeMode={themeMode} variant="outline" className="text-xs">FILTER: FAKE</CyberButton>
                       <CyberButton themeMode={themeMode} variant="outline" className="text-xs">EXPORT CSV</CyberButton>
                  </div>
              </div>
              
              <div className="overflow-y-auto max-h-[calc(100vh-300px)] pr-4 custom-scrollbar">
                  <EvidenceTimeline items={MOCK_EVIDENCE} themeMode={themeMode} />
              </div>
          </CyberCard>

          <div className="flex flex-col gap-6">
              <CyberCard themeMode={themeMode} title="CHAIN OF CUSTODY">
                   <div className="space-y-4">
                       <div className="p-3 bg-white/5 border border-white/10 rounded">
                           <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Digital Signature</div>
                           <div className="text-xs font-mono text-emerald-400 break-all">
                               0x7f8a9b2c3d4e5f6g7h8i9j0k1l2m3n4o
                           </div>
                       </div>
                       <div className="flex items-center gap-2 text-xs text-gray-400">
                           <Lock size={14} className="text-emerald-500" />
                           Immutable Ledger Active
                       </div>
                   </div>
              </CyberCard>

              <CyberCard themeMode={themeMode} title="VAULT STATS">
                   <div className="space-y-4">
                       <StatMetric themeMode={themeMode} label="Total Artifacts" value="1,024" />
                       <StatMetric themeMode={themeMode} label="Flagged High Risk" value="42" trend="up" />
                       <CyberProgressBar value={76} max={100} themeMode={themeMode} label="Storage Used" />
                   </div>
              </CyberCard>
          </div>
      </div>
  );

  // --- VIEW: MEDIA ANALYSIS ---
  const MediaUploadView = () => {
      const isPublic = userRole === UserRole.PUBLIC;
      
      return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
          {/* Left Panel: Upload */}
          <div className="lg:col-span-1 space-y-6">
              <CyberCard themeMode={themeMode} title="EVIDENCE UPLOAD" className="border-dashed border-2 border-gray-700 bg-black/20 flex flex-col items-center justify-center min-h-[300px]">
                  <Upload className={`w-16 h-16 mb-4 ${colors.text} opacity-50`} />
                  <p className="text-sm text-gray-400 text-center mb-6 px-8">
                      {isPublic ? "Drag & Drop IMAGE files only (Max 5MB)." : "Drag & Drop footage, audio logs, or image files for deep forensic analysis."}
                  </p>
                  <div className="flex gap-2 w-full px-6">
                      <CyberButton themeMode={themeMode} className="flex-1">SELECT FILE</CyberButton>
                  </div>
                  {isPublic && <div className="mt-4 text-[10px] text-amber-500 font-mono border border-amber-900 bg-amber-900/10 px-2 py-1">VIDEO UPLOAD LOCKED</div>}
              </CyberCard>
              
              {!isPublic && (
              <CyberCard themeMode={themeMode} title="QUEUE">
                  <div className="space-y-3">
                      <div className="flex items-center gap-3 p-2 bg-white/5 border border-white/10 rounded">
                          <FileWarning className="text-amber-500" size={16} />
                          <div className="flex-1 min-w-0">
                              <div className="text-xs font-bold text-white truncate">suspect_interview_clip_04.mp4</div>
                              <div className="text-[10px] text-gray-500">24MB • Processing...</div>
                          </div>
                          <div className="w-4 h-4 rounded-full border-2 border-t-transparent border-neon-green animate-spin"></div>
                      </div>
                  </div>
              </CyberCard>
              )}
          </div>

          {/* Right Panel: Analysis Workbench */}
          <CyberCard 
            themeMode={themeMode} 
            title="FORENSIC WORKBENCH" 
            className="lg:col-span-2 flex flex-col"
            locked={isPublic}
            lockedMessage="ADVANCED ANALYSIS RESTRICTED"
          >
              <div className="flex-1 bg-black/40 border border-white/5 rounded mb-4 relative overflow-hidden flex items-center justify-center">
                   {/* Mock Waveform / Analysis Visual */}
                   <div className="absolute inset-0 flex items-center justify-center gap-1 opacity-30">
                       {Array.from({ length: 40 }).map((_, i) => (
                           <div 
                                key={i} 
                                className={`w-2 bg-neon-green rounded-full transition-all duration-300 animate-pulse`} 
                                style={{ height: `${Math.random() * 80 + 20}%`, animationDelay: `${i * 0.05}s` }}
                           ></div>
                       ))}
                   </div>
                   <div className="z-10 text-center">
                       <h3 className="text-2xl font-bold text-white mb-2">ANALYZING ARTIFACTS</h3>
                       <p className="text-neon-green font-mono text-sm animate-pulse">FRAME 1042 / 2400</p>
                   </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                  <div className="p-3 bg-white/5 rounded border border-white/10">
                      <div className="text-[10px] text-gray-400 uppercase mb-1">Deepfake Prob.</div>
                      <div className="text-2xl font-bold text-red-500">98.2%</div>
                  </div>
                  <div className="p-3 bg-white/5 rounded border border-white/10">
                      <div className="text-[10px] text-gray-400 uppercase mb-1">Audio Match</div>
                      <div className="text-2xl font-bold text-amber-500">LOW</div>
                  </div>
                  <div className="p-3 bg-white/5 rounded border border-white/10">
                      <div className="text-[10px] text-gray-400 uppercase mb-1">Sync Error</div>
                      <div className="text-2xl font-bold text-white">45ms</div>
                  </div>
              </div>

              <ExplainableVerdictCard 
                themeMode={themeMode}
                verdict="FAKE"
                confidence={98.2}
                reason="Lip movements do not synchronize with audio phonemes. Spectrum analysis indicates synthetic voice generation."
                factors={{ face: 60, temporal: 45, artifact: 95 }}
                isVisible={!isPublic}
              />

              <div className="mt-4 flex justify-end gap-3">
                  <CyberButton themeMode={themeMode} variant="outline">EXPORT REPORT</CyberButton>
                  <CyberButton themeMode={themeMode} variant="danger">FLAG AS THREAT</CyberButton>
              </div>
          </CyberCard>
      </div>
  )};

  // --- VIEW: AI MODELS ---
  const AIModelsView = () => (
      <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {MOCK_MODELS.map((model, idx) => (
                  <CyberCard key={idx} themeMode={themeMode} className="hover:border-neon-green transition-colors">
                      <div className="flex justify-between items-start mb-4">
                          <div className={`p-2 rounded bg-white/5 ${colors.text}`}>
                              <Cpu size={20} />
                          </div>
                          <CyberBadge label={model.status} status={model.status === 'Online' ? 'active' : model.status === 'Processing' ? 'warning' : 'neutral'} />
                      </div>
                      <h3 className="text-lg font-bold text-white mb-1">{model.name}</h3>
                      <p className="text-xs text-gray-500 mb-4 font-mono">Ver: {model.version} • {model.type}</p>
                      
                      <div className="space-y-3">
                          <CyberProgressBar value={parseFloat(model.accuracy)} max={100} themeMode={themeMode} label="Accuracy" />
                          <div className="flex justify-between text-xs border-t border-white/10 pt-2 mt-2">
                              <span className="text-gray-500">LATENCY</span>
                              <span className="text-white font-mono">{model.latency}</span>
                          </div>
                      </div>
                  </CyberCard>
              ))}
          </div>
          
          <CyberCard themeMode={themeMode} title="MODEL PERFORMANCE HISTORY">
              <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={CHART_DATA_ACCURACY}>
                        <defs>
                            <linearGradient id="colorLat" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#FFB800" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#FFB800" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                        <XAxis dataKey="time" stroke="#666" tick={{fill: '#666', fontSize: 10}} />
                        <YAxis stroke="#666" tick={{fill: '#666', fontSize: 10}} />
                        <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #333' }} />
                        <Legend />
                        <Area type="monotone" dataKey="accuracy" stroke={colors.primary} fillOpacity={0.1} fill={colors.primary} name="Accuracy %" />
                        <Area type="monotone" dataKey="latency" stroke="#FFB800" fillOpacity={1} fill="url(#colorLat)" name="Latency (ms)" />
                    </AreaChart>
                  </ResponsiveContainer>
              </div>
          </CyberCard>
      </div>
  );

  // --- VIEW: ANALYTICS ---
  const AnalyticsView = () => (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CyberCard themeMode={themeMode} title="ATTACK VECTORS">
              <div className="h-[300px] flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                          <Pie
                            data={CHART_DATA_THREATS}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {CHART_DATA_THREATS.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.fill} stroke="none" />
                            ))}
                          </Pie>
                          <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #333' }} />
                          <Legend verticalAlign="bottom" height={36} />
                      </PieChart>
                  </ResponsiveContainer>
              </div>
          </CyberCard>

          <CyberCard themeMode={themeMode} title="WEEKLY DETECTIONS">
               <div className="h-[300px]">
                   <ResponsiveContainer width="100%" height="100%">
                       <BarChart data={CHART_DATA_ACCURACY}>
                           <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                           <XAxis dataKey="time" stroke="#666" tick={{fill: '#666', fontSize: 10}} />
                           <YAxis stroke="#666" tick={{fill: '#666', fontSize: 10}} />
                           <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#000', border: '1px solid #333' }} />
                           <Bar dataKey="accuracy" fill={colors.primary} barSize={20} radius={[4, 4, 0, 0]} />
                       </BarChart>
                   </ResponsiveContainer>
               </div>
          </CyberCard>

          <CyberCard themeMode={themeMode} title="SYSTEM REPORT" className="lg:col-span-2">
               <div className="flex justify-between items-center bg-white/5 p-4 rounded border border-white/10">
                   <div>
                       <h4 className="text-white font-bold mb-1">Monthly Security Audit</h4>
                       <p className="text-xs text-gray-500">Generated on Oct 24, 2023 • PDF Format</p>
                   </div>
                   <CyberButton themeMode={themeMode} locked={userRole !== UserRole.ADMIN} tooltip="Admin Download Only">DOWNLOAD PDF</CyberButton>
               </div>
          </CyberCard>
      </div>
  );

  // --- VIEW: SETTINGS ---
  const SettingsView = () => (
      <div className="max-w-3xl mx-auto space-y-6">
          <CyberCard themeMode={themeMode} title="VISUAL CONFIGURATION">
              <div className="flex items-center justify-between mb-6">
                  <div>
                      <h4 className="text-white font-bold">Theme Mode</h4>
                      <p className="text-xs text-gray-500">Adjust HUD interface colors</p>
                  </div>
                  <div className="flex gap-2">
                      <button onClick={() => setThemeMode(ThemeMode.GREEN)} className={`w-8 h-8 rounded-full bg-emerald-500 border-2 ${themeMode === 'green' ? 'border-white' : 'border-transparent'} hover:scale-110 transition-transform`}></button>
                      <button onClick={() => setThemeMode(ThemeMode.BLUE)} className={`w-8 h-8 rounded-full bg-cyan-500 border-2 ${themeMode === 'blue' ? 'border-white' : 'border-transparent'} hover:scale-110 transition-transform`}></button>
                      <button onClick={() => setThemeMode(ThemeMode.AMBER)} className={`w-8 h-8 rounded-full bg-amber-500 border-2 ${themeMode === 'amber' ? 'border-white' : 'border-transparent'} hover:scale-110 transition-transform`}></button>
                  </div>
              </div>
              <div className="flex items-center justify-between">
                  <div>
                      <h4 className="text-white font-bold">Simulation Mode</h4>
                      <p className="text-xs text-gray-500">Toggle mock data streams</p>
                  </div>
                  <div className={`w-12 h-6 rounded-full bg-gray-700 relative cursor-pointer`}>
                      <div className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-all transform translate-x-6`}></div>
                  </div>
              </div>
          </CyberCard>

           <CyberCard 
                themeMode={themeMode} 
                title="SYSTEM PERMISSIONS" 
                locked={userRole !== UserRole.ADMIN} 
                lockedMessage="ADMIN ACCESS REQUIRED"
            >
              <div className="space-y-4">
                  {[
                      { role: 'Admin', users: 2, access: 'Full' },
                      { role: 'Operator', users: 5, access: 'Monitoring Only' },
                      { role: 'Analyst', users: 12, access: 'Read Only' }
                  ].map((r, i) => (
                      <div key={i} className="flex justify-between items-center p-3 bg-white/5 rounded">
                          <span className="text-white font-mono">{r.role}</span>
                          <span className="text-xs text-gray-400">{r.users} Users • {r.access}</span>
                          <CyberButton themeMode={themeMode} variant="outline" className="text-[10px] py-1 h-auto">EDIT</CyberButton>
                      </div>
                  ))}
              </div>
           </CyberCard>

           <CyberCard themeMode={themeMode} title="DANGER ZONE" locked={userRole !== UserRole.ADMIN} lockedMessage="ADMIN ONLY">
               <div className="flex justify-between items-center">
                   <div>
                       <h4 className="text-red-500 font-bold">System Reset</h4>
                       <p className="text-xs text-gray-500">Flush all logs and reset AI models</p>
                   </div>
                   <CyberButton themeMode={themeMode} variant="danger">INITIATE RESET</CyberButton>
               </div>
           </CyberCard>
      </div>
  );

  const AlertsView = () => (
      <CyberCard themeMode={themeMode} title="ALERT CENTER" className="h-full flex flex-col">
          <div className="flex gap-4 mb-4">
               <div className="relative flex-1">
                   <Search className="absolute left-3 top-2.5 text-gray-500" size={16} />
                   <input type="text" placeholder="Filter alerts by ID, Source, or Severity..." className="w-full bg-black/40 border border-white/10 rounded py-2 pl-10 pr-4 text-sm text-white focus:border-neon-green outline-none" />
               </div>
               <CyberButton themeMode={themeMode} variant="outline" locked={userRole === UserRole.ANALYST}>EXPORT LOGS</CyberButton>
          </div>
          <div className="flex-1 overflow-auto rounded border border-white/10">
              <table className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-gray-400 font-mono text-xs uppercase sticky top-0 bg-black z-10">
                      <tr>
                          <th className="p-3">Status</th>
                          <th className="p-3">Severity</th>
                          <th className="p-3">Message</th>
                          <th className="p-3">Location</th>
                          <th className="p-3">Time</th>
                          <th className="p-3 text-right">Action</th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                      {MOCK_ALERTS.map((alert) => (
                          <tr key={alert.id} className="hover:bg-white/5 transition-colors group">
                              <td className="p-3"><CyberBadge label={alert.status} status={alert.status === 'NEW' ? 'critical' : alert.status === 'ACKNOWLEDGED' ? 'warning' : 'neutral'} /></td>
                              <td className="p-3">
                                  {/* Replaced Text with Compact Meter */}
                                  <ThreatRiskMeter score={getSeverityScore(alert.severity)} role={userRole!} variant="pill" showLabel={true} />
                              </td>
                              <td className="p-3 text-white">{alert.message}</td>
                              <td className="p-3 text-gray-400 font-mono text-xs">{alert.location}</td>
                              <td className="p-3 text-gray-500 font-mono text-xs">{alert.timestamp}</td>
                              <td className="p-3 text-right">
                                  {userRole !== UserRole.ANALYST ? (
                                    <button className="text-neon-green hover:underline text-xs uppercase opacity-0 group-hover:opacity-100 transition-opacity">Investigate</button>
                                  ) : (
                                    <span className="text-gray-600 text-[10px] uppercase">Read Only</span>
                                  )}
                              </td>
                          </tr>
                      ))}
                  </tbody>
              </table>
          </div>
      </CyberCard>
  );

  // --- ROUTING LOGIC ---

  if (currentPage === Page.LANDING) {
    return <LandingPage onStart={() => setCurrentPage(Page.AUTH)} />;
  }

  if (currentPage === Page.AUTH) {
    return <AuthPage onLogin={handleLogin} />;
  }

  return (
    <div className={`min-h-screen bg-black text-white font-sans flex overflow-hidden transition-colors duration-500 ${themeMode === 'green' ? 'selection:bg-emerald-500/30' : themeMode === 'blue' ? 'selection:bg-cyan-500/30' : 'selection:bg-amber-500/30'}`}>
      
      {/* ACCESS DENIED MODAL */}
      {accessDeniedModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
              <div className="bg-black border-2 border-red-500 p-8 max-w-md w-full relative shadow-[0_0_50px_rgba(255,0,0,0.2)]">
                  <button onClick={() => setAccessDeniedModal(false)} className="absolute top-4 right-4 text-gray-500 hover:text-white"><X /></button>
                  <AlertOctagon className="w-16 h-16 text-red-500 mx-auto mb-6 animate-pulse" />
                  <h2 className="text-2xl font-bold text-center text-red-500 mb-2 tracking-widest uppercase">Access Denied</h2>
                  <p className="text-center text-gray-400 mb-8">
                      Your current role <span className="text-white font-bold">({userRole})</span> does not have clearance to access this module. Please contact your system administrator.
                  </p>
                  <CyberButton themeMode={themeMode} variant="danger" className="w-full" onClick={() => setAccessDeniedModal(false)}>ACKNOWLEDGE</CyberButton>
              </div>
          </div>
      )}

      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-black border-r border-white/10 flex flex-col transition-all duration-300 z-20`}>
        <div className="p-6 flex items-center gap-3 border-b border-white/10 h-20">
             <Shield className={`w-8 h-8 ${colors.text} shrink-0`} />
             {isSidebarOpen && <span className="font-bold tracking-widest text-lg animate-in fade-in">SATYA NETRA</span>}
        </div>
        
        <nav className="flex-1 py-6 px-2 overflow-y-auto custom-scrollbar">
            <div className="mb-6">
                {isSidebarOpen && <h3 className="text-xs text-gray-600 font-mono px-4 mb-2 tracking-widest">SURVEILLANCE</h3>}
                <NavItem page={Page.DASHBOARD} icon={Activity} label="DASHBOARD" />
                <NavItem page={Page.LIVE_STREAM} icon={Eye} label="LIVE FEED" />
                <NavItem page={Page.ALERTS} icon={AlertTriangle} label="ALERTS" />
            </div>
            
            <div className="mb-6">
                {isSidebarOpen && <h3 className="text-xs text-gray-600 font-mono px-4 mb-2 tracking-widest">INTELLIGENCE</h3>}
                <NavItem page={Page.MEDIA_UPLOAD} icon={Upload} label="MEDIA FORENSICS" />
                <NavItem page={Page.EVIDENCE_VAULT} icon={Archive} label="EVIDENCE VAULT" />
                <NavItem page={Page.AI_INSIGHTS} icon={Cpu} label="AI MODELS" />
                <NavItem page={Page.ANALYTICS} icon={BarChart2} label="REPORTS" />
            </div>

            <div>
                {isSidebarOpen && <h3 className="text-xs text-gray-600 font-mono px-4 mb-2 tracking-widest">SYSTEM</h3>}
                <NavItem page={Page.SETTINGS} icon={Settings} label="CONFIGURATION" />
                <NavItem page={Page.ABOUT} icon={Info} label="ABOUT SYSTEM" />
            </div>
        </nav>

        <div className="p-4 border-t border-white/10 bg-white/5">
            <div className={`flex items-center gap-3 ${!isSidebarOpen && 'justify-center'}`}>
                <div className={`w-8 h-8 rounded bg-gray-800 flex items-center justify-center ${colors.text} border border-white/10`}>
                    <User size={16} />
                </div>
                {isSidebarOpen && (
                    <div className="flex-1 min-w-0">
                        <div className="text-sm font-bold truncate">CMD. OPERATOR</div>
                        <RoleBadge role={userRole || UserRole.PUBLIC} />
                    </div>
                )}
                {isSidebarOpen && (
                    <button onClick={handleLogout} className="text-gray-500 hover:text-red-500 transition-colors">
                        <LogOut size={16} />
                    </button>
                )}
            </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,rgba(20,20,20,1)_0%,rgba(5,5,5,1)_100%)]">
        {/* Background Grids */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none"></div>
        
        {/* Header */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-6 bg-black/60 backdrop-blur-md z-10 sticky top-0">
            <div className="flex items-center gap-4">
                <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-gray-400 hover:text-white transition-colors">
                    {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
                <div className="h-6 w-[1px] bg-gray-800"></div>
                <h1 className="text-xl font-bold tracking-wide uppercase flex items-center gap-2">
                    <span className={colors.text}>//</span> {currentPage.replace('_', ' ')}
                </h1>
            </div>

            <div className="flex items-center gap-4">
                 <div className="hidden md:flex items-center bg-black/40 rounded px-3 py-1.5 border border-white/10 focus-within:border-white/30 transition-colors w-64">
                     <Search size={14} className="text-gray-500 mr-2" />
                     <input type="text" placeholder="CMD_SEARCH..." className="bg-transparent border-none outline-none text-sm w-full text-gray-300 placeholder-gray-600 font-mono" />
                 </div>
                 {/* Replaced Static Header Badge with Risk Meter Pill */}
                 <ThreatRiskMeter score={89} role={userRole!} variant="pill" showLabel={true} />
            </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 scroll-smooth custom-scrollbar">
             {/* RENDER PAGE BASED ON ROLE & SELECTION */}
             {currentPage === Page.DASHBOARD && (userRole === UserRole.PUBLIC ? <PublicDashboard /> : <DashboardView />)}
             {currentPage === Page.LIVE_STREAM && hasAccess(Page.LIVE_STREAM) && <LiveStreamView />}
             {currentPage === Page.MEDIA_UPLOAD && hasAccess(Page.MEDIA_UPLOAD) && <MediaUploadView />}
             {currentPage === Page.EVIDENCE_VAULT && hasAccess(Page.EVIDENCE_VAULT) && <EvidenceVaultView />}
             {currentPage === Page.AI_INSIGHTS && hasAccess(Page.AI_INSIGHTS) && <AIModelsView />}
             {currentPage === Page.ANALYTICS && hasAccess(Page.ANALYTICS) && <AnalyticsView />}
             {currentPage === Page.ALERTS && hasAccess(Page.ALERTS) && <AlertsView />}
             {currentPage === Page.SETTINGS && hasAccess(Page.SETTINGS) && <SettingsView />}
             
             {/* Fallback for other pages */}
             {!hasAccess(currentPage) && currentPage !== Page.DASHBOARD && (
                 <div className="flex flex-col items-center justify-center h-full text-gray-500 opacity-50 animate-in zoom-in-95">
                     <Lock size={64} className="mb-6 text-red-900" />
                     <h2 className="text-3xl font-bold text-red-700 mb-2 uppercase tracking-widest">Security Lockout</h2>
                     <p className="font-mono text-sm">Clearance Level Insufficient for Module: {currentPage}</p>
                 </div>
             )}
        </div>
      </main>
    </div>
  );
}

export default App;