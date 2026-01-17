
export enum UserRole {
  PUBLIC = 'PUBLIC',
  ANALYST = 'ANALYST',
  OPERATOR = 'OPERATOR',
  ADMIN = 'ADMIN'
}

export enum Page {
  LANDING = 'LANDING',
  AUTH = 'AUTH',
  DASHBOARD = 'DASHBOARD',
  LIVE_STREAM = 'LIVE_STREAM',
  MEDIA_UPLOAD = 'MEDIA_UPLOAD',
  AI_INSIGHTS = 'AI_INSIGHTS',
  ALERTS = 'ALERTS',
  ANALYTICS = 'ANALYTICS',
  SETTINGS = 'SETTINGS',
  ABOUT = 'ABOUT',
  EVIDENCE_VAULT = 'EVIDENCE_VAULT'
}

export enum ThemeMode {
  GREEN = 'green',
  BLUE = 'blue',
  AMBER = 'amber'
}

export interface Alert {
  id: string;
  timestamp: string;
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  message: string;
  location: string;
  status: 'NEW' | 'ACKNOWLEDGED' | 'RESOLVED';
}

export interface DetectionLog {
  id: string;
  timestamp: string;
  type: 'DEEPFAKE_AUDIO' | 'DEEPFAKE_VIDEO' | 'FACE_SWAP';
  confidence: number;
  source: string;
}

export interface EvidenceItem {
    id: string;
    timestamp: string;
    date: string;
    mediaType: 'IMAGE' | 'VIDEO' | 'STREAM';
    verdict: 'REAL' | 'FAKE';
    riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    confidence: number;
    summary: string;
    detectedBy: string;
    snapshotUrl?: string;
}
