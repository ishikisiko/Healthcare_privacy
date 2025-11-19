export type DataCategory = 
  | 'personal_info'
  | 'health_records'
  | 'location_data'
  | 'device_data'
  | 'usage_behavior';

export type DataPurpose = 
  | 'core_functions'
  | 'service_improvement'
  | 'scientific_research'
  | 'commercial_use';

export type SensitivityLevel = 'high' | 'medium' | 'low';

export interface DataItem {
  id: string;
  category: DataCategory;
  name: string;
  description: string;
  sensitivity: SensitivityLevel;
  examples: string[];
}

export interface Purpose {
  id: DataPurpose;
  name: string;
  description: string;
  required: boolean;
  examples: string[];
}

export interface ConsentState {
  [key: string]: boolean; // key format: "dataCategory_purpose"
}

export interface ConsentHistory {
  id: string;
  timestamp: Date;
  action: 'granted' | 'revoked' | 'modified';
  dataCategory: DataCategory;
  purpose: DataPurpose;
  description: string;
}

export interface DataAccessLog {
  id: string;
  timestamp: Date;
  dataCategory: DataCategory;
  purpose: DataPurpose;
  accessor: string;
  description: string;
}

export type ConsentPreset = 'privacy_first' | 'balanced' | 'fully_open';
