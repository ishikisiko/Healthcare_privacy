import type { DataCategory, DataPurpose } from './consent';

export interface VerticalApp {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'telemedicine' | 'fitness' | 'pharmacy' | 'lab' | 'insurance';
  color: string;
}

export interface PermissionRequest {
  id: string;
  appId: string;
  appName: string;
  appIcon: string;
  dataCategory: DataCategory;
  purpose: DataPurpose;
  context: string;
  reason: string;
  timestamp: Date;
}

export type PermissionDecision = 'allow_once' | 'always_allow' | 'deny';

export interface PermissionResponse {
  requestId: string;
  decision: PermissionDecision;
  timestamp: Date;
}
