import React, { useEffect, useState, useRef, useCallback } from 'react';
import { THEME_COLORS } from '../constants';
import { ThemeMode, UserRole, EvidenceItem } from '../types';
import { Lock, ShieldAlert, ShieldCheck, Shield, User, X, ChevronDown, ChevronUp, AlertCircle, CheckCircle, Activity, FileVideo, FileImage, Radio, Clock } from 'lucide-react';

interface CyberProps {
  children?: React.ReactNode;
  className?: string;
  themeMode: ThemeMode;
  onClick?: () => void;
}

export const CyberCard: React.FC<CyberProps & { title?: string; noPadding?: boolean; locked?: boolean; lockedMessage?: string }> = ({ 
    children, className = '', themeMode, title, noPadding = false, locked = false, lockedMessage = "ACCESS RESTRICTED"
}) => {
  const colors = THEME_COLORS[themeMode];
  return (
    <div className={`relative glass-panel ${noPadding ? '' : 'p-6'} ${className} overflow-hidden group flex flex-col`}>
      {/* Corner Accents */}
      <div className={`absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 ${colors.border}`} />
      <div className={`absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 ${colors.border}`} />
      <div className={`absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 ${colors.border}`} />
      <div className={`absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 ${colors.border}`} />
      
      {title && (
        <div className={`mb-4 px-6 pt-6 flex justify-between items-center`}>
            <h3 className={`font-sans font-bold text-lg tracking-wider flex items-center gap-2 ${colors.text} uppercase`}>
            <span className="w-1 h-4 bg-current inline-block mr-2 shadow-[0_0_8px_currentColor]"></span>
            {title}
            </h3>
            {!locked && (
                <div className="flex gap-1">
                    <div className={`w-1 h-1 rounded-full ${colors.bg.replace('/30','')} animate-pulse`}></div>
                    <div className={`w-1 h-1 rounded-full ${colors.bg.replace('/30','')} animate-pulse delay-75`}></div>
                    <div className={`w-1 h-1 rounded-full ${colors.bg.replace('/30','')} animate-pulse delay-150`}></div>
                </div>
            )}
        </div>
      )}
      
      <div className={`relative z-10 flex-1 ${noPadding ? '' : ''} ${locked ? 'blur-sm select-none pointer-events-none opacity-50' : ''}`}>
        {children}
      </div>
      
      {/* Locked Overlay */}
      {locked && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/60 backdrop-blur-[2px] border-2 border-red-500/20 m-1">
              <Lock className="w-12 h-12 text-red-500 mb-2 animate-pulse" />
              <span className="text-red-500 font-bold font-mono tracking-widest uppercase">{lockedMessage}</span>
              <span className="text-xs text-red-400 font-mono mt-1">ELEVATED PRIVILEGES REQUIRED</span>
          </div>
      )}

      {/* Background Grid Scan effect on hover */}
      {!locked && <div className={`absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0)_1px,transparent_1px)] bg-[size:20px_20px] opacity-[0.03] group-hover:opacity-[0.07] transition-opacity pointer-events-none`}></div>}
    </div>
  );
};

export const CyberButton: React.FC<CyberProps & { variant?: 'primary' | 'danger' | 'outline' | 'ghost', locked?: boolean, tooltip?: string }> = ({ 
  children, 
  onClick, 
  className = '', 
  themeMode, 
  variant = 'primary',
  locked = false,
  tooltip
}) => {
  const colors = THEME_COLORS[themeMode];
  
  let baseStyles = "relative px-6 py-2 font-mono font-bold uppercase tracking-wider transition-all duration-300 active:scale-95 cyber-border flex items-center justify-center gap-2 text-sm group";
  let variantStyles = "";

  if (locked) {
      variantStyles = "bg-gray-800/50 text-gray-500 border border-gray-700 cursor-not-allowed";
  } else if (variant === 'primary') {
    variantStyles = `bg-${colors.accent}-900/40 text-white border ${colors.border} hover:bg-${colors.accent}-800/60 hover:shadow-[0_0_15px_rgba(0,255,156,0.3)]`;
  } else if (variant === 'danger') {
    variantStyles = "bg-red-900/20 text-red-500 border border-red-500/50 hover:bg-red-900/40 hover:shadow-[0_0_15px_rgba(255,0,60,0.3)]";
  } else if (variant === 'outline') {
    variantStyles = `bg-transparent ${colors.text} border ${colors.border} hover:bg-white/5 hover:shadow-[0_0_10px_currentColor]`;
  } else {
     variantStyles = `bg-transparent text-gray-400 hover:text-white hover:bg-white/5 border border-transparent`;
  }

  return (
    <button 
        onClick={locked ? undefined : onClick} 
        className={`${baseStyles} ${variantStyles} ${className}`}
        disabled={locked}
        title={locked ? (tooltip || "Access Denied") : ""}
    >
      {locked && <Lock size={14} className="text-gray-500" />}
      {children}
      {locked && tooltip && (
          <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-max px-2 py-1 bg-red-900/90 border border-red-500 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
              {tooltip}
          </div>
      )}
    </button>
  );
};

export const ExplainableVerdictCard: React.FC<{
    verdict: 'REAL' | 'FAKE';
    confidence: number;
    factors: { face: number; temporal: number; artifact: number };
    reason: string;
    themeMode: ThemeMode;
    isVisible?: boolean;
}> = ({ verdict, confidence, factors, reason, themeMode, isVisible = true }) => {
    const [isOpen, setIsOpen] = useState(false);
    
    if (!isVisible) return null;

    const isFake = verdict === 'FAKE';
    const statusColor = isFake ? 'text-red-500' : 'text-emerald-500';
    const borderColor = isFake ? 'border-red-500/30' : 'border-emerald-500/30';
    const bgColor = isFake ? 'bg-red-950/20' : 'bg-emerald-950/20';

    return (
        <div className={`w-full rounded border ${borderColor} ${bgColor} backdrop-blur-sm overflow-hidden transition-all duration-300 mt-4`}>
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-3 hover:bg-white/5 transition-colors group"
            >
                <div className="flex items-center gap-3">
                    {isFake ? <AlertCircle size={18} className="text-red-500 animate-pulse" /> : <CheckCircle size={18} className="text-emerald-500" />}
                    <div className="text-left">
                        <div className="text-[10px] text-gray-400 font-mono uppercase tracking-widest">AI VERDICT</div>
                        <span className={`font-bold font-mono tracking-wider text-sm ${statusColor}`}>
                            {verdict} ({confidence}%)
                        </span>
                    </div>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-gray-400 font-mono uppercase group-hover:text-white transition-colors">
                    <span>Why this verdict?</span>
                    {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </div>
            </button>

            <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                <div className="p-4 pt-0 space-y-4">
                    <div className="p-3 bg-black/40 rounded border border-white/5">
                        <p className="text-xs text-gray-300 font-sans italic leading-relaxed">
                            "{reason}"
                        </p>
                    </div>
                    
                    <div className="space-y-3">
                        <div className="text-[10px] text-gray-500 font-mono uppercase tracking-widest border-b border-white/5 pb-1">Model Contribution</div>
                        
                        <div className="space-y-1">
                            <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                                <span>Face Analysis</span>
                                <span>{factors.face}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 rounded-full" style={{ width: `${factors.face}%` }}></div>
                            </div>
                        </div>

                        <div className="space-y-1">
                            <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                                <span>Temporal Consistency</span>
                                <span>{factors.temporal}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                                <div className="h-full bg-purple-500 rounded-full" style={{ width: `${factors.temporal}%` }}></div>
                            </div>
                        </div>

                        <div className="space-y-1">
                            <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                                <span>Artifact Detection</span>
                                <span>{factors.artifact}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                                <div className="h-full bg-orange-500 rounded-full" style={{ width: `${factors.artifact}%` }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const ThreatRiskMeter: React.FC<{
    score: number; // 0-100
    size?: 'sm' | 'md' | 'lg';
    role: UserRole;
    variant?: 'gauge' | 'pill';
    showLabel?: boolean;
}> = ({ score, size = 'md', role, variant = 'gauge', showLabel = true }) => {
    // RBAC: Cap visual representation for Public
    const isPublic = role === UserRole.PUBLIC;
    const effectiveScore = isPublic ? Math.min(score, 45) : score; // Cap at medium

    let level = 'LOW';
    let colorClass = 'text-neon-green';
    let bgClass = 'bg-neon-green';
    let actionHint = 'Monitoring';

    if (effectiveScore > 85) {
        level = 'CRITICAL';
        colorClass = 'text-red-500';
        bgClass = 'bg-red-500';
        actionHint = 'IMMEDIATE ACTION';
    } else if (effectiveScore > 60) {
        level = 'HIGH';
        colorClass = 'text-orange-500';
        bgClass = 'bg-orange-500';
        actionHint = 'Action Recommended';
    } else if (effectiveScore > 30) {
        level = 'MEDIUM';
        colorClass = 'text-yellow-400';
        bgClass = 'bg-yellow-400';
        actionHint = 'Review Required';
    }

    // Adjust for public visibility on labels
    if (isPublic && score > 45) {
        // Even if capped score is medium, real score might be high. 
        // We already capped score, so levels are consistent with capped score.
        actionHint = 'Limited Access';
    }

    // PILL VARIANT (Compact)
    if (variant === 'pill') {
        return (
             <div className={`flex items-center gap-2 ${size === 'sm' ? 'text-[10px]' : 'text-xs'} font-mono uppercase tracking-wider`}>
                 <div className={`h-2 w-2 rounded-full ${bgClass} ${level === 'CRITICAL' ? 'animate-pulse' : ''}`}></div>
                 <span className={`${colorClass} font-bold`}>{level}</span>
                 {showLabel && !isPublic && level === 'CRITICAL' && <span className="hidden sm:inline text-gray-500">| {actionHint}</span>}
             </div>
        );
    }

    // GAUGE VARIANT
    const radius = 40;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (effectiveScore / 100) * circumference;

    return (
        <div className="flex flex-col items-center justify-center relative">
            <div className="relative">
                {/* SVG Gauge */}
                <svg className="transform -rotate-90" width="100" height="100">
                    <circle cx="50" cy="50" r={radius} stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="transparent" />
                    <circle 
                        cx="50" 
                        cy="50" 
                        r={radius} 
                        stroke="currentColor" 
                        strokeWidth="8" 
                        fill="transparent" 
                        strokeDasharray={circumference} 
                        strokeDashoffset={offset}
                        className={`${colorClass} transition-all duration-1000 ease-out`}
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={`text-2xl font-bold ${colorClass}`}>{effectiveScore}%</span>
                </div>
            </div>
            
            <div className="text-center mt-2">
                <div className={`font-bold font-mono tracking-widest ${colorClass} ${level === 'CRITICAL' || level === 'HIGH' ? 'animate-pulse' : ''}`}>
                    {level}
                </div>
                {!isPublic && (
                    <div className="text-[10px] text-gray-400 font-mono uppercase mt-1 px-2 py-0.5 rounded border border-white/10 bg-black/40">
                        {actionHint}
                    </div>
                )}
            </div>
            
            {/* Glow effect for Critical */}
            {level === 'CRITICAL' && !isPublic && (
                 <div className="absolute inset-0 bg-red-500/10 blur-xl rounded-full animate-pulse pointer-events-none"></div>
            )}
        </div>
    );
};

export const EvidenceTimeline: React.FC<{ items: EvidenceItem[]; themeMode: ThemeMode }> = ({ items, themeMode }) => {
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const colors = THEME_COLORS[themeMode];

    return (
        <div className="relative pl-6 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-0 before:w-[2px] before:bg-white/10">
            {items.map((item) => {
                const isExpanded = expandedId === item.id;
                const isFake = item.verdict === 'FAKE';
                const statusColor = isFake ? 'text-red-500' : 'text-emerald-500';
                
                let Icon = FileImage;
                if(item.mediaType === 'VIDEO') Icon = FileVideo;
                if(item.mediaType === 'STREAM') Icon = Radio;

                return (
                    <div key={item.id} className="relative group">
                        {/* Timeline Dot */}
                        <div className={`absolute -left-[22px] top-1 w-4 h-4 rounded-full border-2 bg-black z-10 transition-colors duration-300
                            ${isFake ? 'border-red-500 group-hover:bg-red-500' : 'border-emerald-500 group-hover:bg-emerald-500'}
                            ${isExpanded ? (isFake ? 'bg-red-500 shadow-[0_0_10px_red]' : 'bg-emerald-500 shadow-[0_0_10px_#00FF9C]') : ''}
                        `}></div>

                        <div 
                            className={`glass-panel rounded transition-all duration-300 cursor-pointer overflow-hidden border
                                ${isExpanded ? 'border-white/20 bg-white/5' : 'border-transparent bg-transparent hover:bg-white/5 hover:border-white/10'}
                            `}
                            onClick={() => setExpandedId(isExpanded ? null : item.id)}
                        >
                            {/* Summary Header */}
                            <div className="flex flex-col md:flex-row gap-4 p-4">
                                <div className="flex items-center gap-3 md:w-48 shrink-0">
                                    <div className="text-gray-500">
                                        <div className="font-mono text-sm text-white">{item.timestamp}</div>
                                        <div className="text-[10px] font-mono">{item.date}</div>
                                    </div>
                                    <div className={`p-2 rounded bg-white/5 text-gray-400`}>
                                        <Icon size={16} />
                                    </div>
                                </div>

                                <div className="flex-1 flex justify-between items-center">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className={`text-sm font-bold tracking-widest ${statusColor}`}>{item.verdict}</span>
                                            {item.riskLevel === 'CRITICAL' && <span className="text-[10px] bg-red-500/20 text-red-500 px-1 rounded font-bold animate-pulse">CRITICAL</span>}
                                        </div>
                                        <div className="text-xs text-gray-400 font-mono">ID: {item.id}</div>
                                    </div>
                                    <div className="text-gray-500">
                                        {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                    </div>
                                </div>
                            </div>

                            {/* Expanded Details */}
                            <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 px-4 overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-96 pb-4 opacity-100' : 'max-h-0 pb-0 opacity-0'}`}>
                                {/* Snapshot */}
                                <div className="md:col-span-1 aspect-video bg-black rounded border border-white/10 relative overflow-hidden group/img">
                                    {item.snapshotUrl ? (
                                        <img src={item.snapshotUrl} alt="Evidence" className="w-full h-full object-cover opacity-60 group-hover/img:opacity-100 transition-opacity" />
                                    ) : (
                                        <div className="flex items-center justify-center h-full text-xs text-gray-600 font-mono">NO PREVIEW</div>
                                    )}
                                    <div className="absolute top-2 left-2 bg-black/60 px-2 py-0.5 rounded text-[10px] text-white font-mono border border-white/10">CONF: {item.confidence}%</div>
                                </div>

                                {/* Data */}
                                <div className="md:col-span-2 space-y-4 font-mono text-xs">
                                    <div>
                                        <div className="text-gray-500 uppercase tracking-widest mb-1 text-[10px]">Analysis Summary</div>
                                        <p className="text-gray-300 leading-relaxed border-l-2 border-white/10 pl-3">
                                            {item.summary}
                                        </p>
                                    </div>
                                    
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <div className="text-gray-500 uppercase tracking-widest mb-1 text-[10px]">Detected By</div>
                                            <div className="text-emerald-400">{item.detectedBy}</div>
                                        </div>
                                        <div>
                                             <div className="text-gray-500 uppercase tracking-widest mb-1 text-[10px]">Chain of Custody</div>
                                             <div className="text-gray-400 flex items-center gap-1">
                                                <Lock size={10} /> Encrypted (SHA-256)
                                             </div>
                                        </div>
                                    </div>

                                    <div className="flex gap-2 mt-2">
                                        <button className="flex-1 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-center transition-colors">
                                            DOWNLOAD LOG
                                        </button>
                                        <button className="flex-1 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-center transition-colors text-red-400 hover:text-red-300">
                                            ESCALATE
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export const StatMetric: React.FC<{ label: string; value: string | number; themeMode: ThemeMode; subtext?: string; trend?: 'up' | 'down' | 'neutral' }> = ({
  label, value, themeMode, subtext, trend
}) => {
  const colors = THEME_COLORS[themeMode];
  return (
    <div className="flex flex-col p-3 rounded border border-white/5 bg-white/5 hover:border-white/10 transition-colors">
      <span className="text-gray-400 text-[10px] font-mono uppercase mb-1 tracking-widest">{label}</span>
      <div className="flex items-end gap-2">
        <span className={`text-2xl font-bold font-mono text-white`}>{value}</span>
        {trend && (
            <span className={`text-xs mb-1 font-bold ${trend === 'up' ? colors.text : 'text-red-500'}`}>
                {trend === 'up' ? '▲' : '▼'}
            </span>
        )}
      </div>
      {subtext && <span className="text-[10px] text-gray-500 mt-1">{subtext}</span>}
    </div>
  );
}

export const ScanLine: React.FC<{ themeMode: ThemeMode }> = ({ themeMode }) => {
    const colors = THEME_COLORS[themeMode];
    return (
        <div className={`absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-20`}>
             <div className={`w-full h-[2px] ${colors.bg.replace('/20','')} shadow-[0_0_10px_currentColor] absolute animate-scan top-0`}></div>
        </div>
    )
}

export const CyberBadge: React.FC<{ label: string; status: 'active' | 'warning' | 'critical' | 'neutral' }> = ({ label, status }) => {
    const colorMap = {
        active: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        warning: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
        critical: 'bg-red-500/10 text-red-400 border-red-500/20',
        neutral: 'bg-gray-500/10 text-gray-400 border-gray-500/20'
    };
    return (
        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${colorMap[status]}`}>
            {label}
        </span>
    );
}

export const CyberProgressBar: React.FC<{ value: number; max: number; themeMode: ThemeMode; label?: string }> = ({ value, max, themeMode, label }) => {
    const percentage = Math.min((value / max) * 100, 100);
    const colors = THEME_COLORS[themeMode];
    
    return (
        <div className="w-full">
            {label && <div className="flex justify-between text-xs mb-1 text-gray-400 font-mono"><span>{label}</span><span>{Math.round(percentage)}%</span></div>}
            <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                <div 
                    className={`h-full transition-all duration-500 ${themeMode === 'green' ? 'bg-emerald-500' : themeMode === 'blue' ? 'bg-cyan-500' : 'bg-amber-500'}`} 
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    )
}

export const TerminalLog: React.FC<{ logs: string[] }> = ({ logs }) => {
    return (
        <div className="font-mono text-xs space-y-1 p-2 h-full overflow-hidden flex flex-col justify-end">
            {logs.map((log, i) => (
                <div key={i} className="flex gap-2 text-gray-400 border-b border-white/5 pb-1 last:border-0">
                    <span className="text-gray-600">[{new Date().toLocaleTimeString()}]</span>
                    <span className="text-emerald-500">$</span>
                    <span className={i === logs.length - 1 ? "animate-pulse text-white" : ""}>{log}</span>
                </div>
            ))}
        </div>
    )
}

export const RoleBadge: React.FC<{ role: UserRole }> = ({ role }) => {
    const config = {
        [UserRole.PUBLIC]: { icon: User, color: 'text-gray-400', bg: 'bg-gray-800', border: 'border-gray-600' },
        [UserRole.ANALYST]: { icon: Shield, color: 'text-cyan-400', bg: 'bg-cyan-950', border: 'border-cyan-500' },
        [UserRole.OPERATOR]: { icon: ShieldCheck, color: 'text-emerald-400', bg: 'bg-emerald-950', border: 'border-emerald-500' },
        [UserRole.ADMIN]: { icon: ShieldAlert, color: 'text-red-400', bg: 'bg-red-950', border: 'border-red-500' },
    };
    
    const { icon: Icon, color, bg, border } = config[role] || config[UserRole.PUBLIC];
    
    return (
        <div className={`flex items-center gap-2 px-3 py-1 rounded-full border ${bg} ${border} ${color}`}>
            <Icon size={12} />
            <span className="text-[10px] font-bold uppercase tracking-wider">{role}</span>
        </div>
    )
}

export const DraggableCameraPreview: React.FC<{ themeMode: ThemeMode; onClose: () => void }> = ({ themeMode, onClose }) => {
    const [position, setPosition] = useState({ x: 20, y: window.innerHeight - 240 }); 
    const [isDragging, setIsDragging] = useState(false);
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
    const videoRef = useRef<HTMLVideoElement>(null);
    const colors = THEME_COLORS[themeMode];

    useEffect(() => {
        // Start camera
        const startCamera = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (err) {
                console.error("Error accessing webcam:", err);
            }
        };

        startCamera();

        return () => {
            // Cleanup stream
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        setDragOffset({
            x: e.clientX - position.x,
            y: e.clientY - position.y
        });
    };

    const handleMouseMove = useCallback((e: MouseEvent) => {
        if (isDragging) {
            setPosition({
                x: e.clientX - dragOffset.x,
                y: e.clientY - dragOffset.y
            });
        }
    }, [isDragging, dragOffset]);

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    useEffect(() => {
        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        } else {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        }
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, handleMouseMove]);

    return (
        <div 
            className="fixed z-50 w-64 bg-black/80 border-2 shadow-[0_0_20px_rgba(0,0,0,0.5)] backdrop-blur-md flex flex-col overflow-hidden"
            style={{ 
                left: position.x, 
                top: position.y,
                borderColor: colors.primary,
                cursor: isDragging ? 'grabbing' : 'auto'
            }}
        >
            <div 
                className={`flex justify-between items-center p-2 ${colors.bg} border-b border-white/10 cursor-grab active:cursor-grabbing`}
                onMouseDown={handleMouseDown}
            >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    OP_CAM_FEED
                </div>
                <button onClick={onClose} className="text-gray-400 hover:text-white">
                    <X size={14} />
                </button>
            </div>
            <div className="relative aspect-video bg-black">
                <video 
                    ref={videoRef} 
                    autoPlay 
                    muted 
                    playsInline 
                    className="w-full h-full object-cover transform scale-x-[-1]" 
                />
                <ScanLine themeMode={themeMode} />
                 <div className="absolute bottom-1 right-1 px-1 bg-black/60 text-[10px] font-mono text-neon-green border border-neon-green/30">
                    REC
                </div>
            </div>
        </div>
    );
};