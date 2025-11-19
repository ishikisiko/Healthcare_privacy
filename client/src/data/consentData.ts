import type { DataItem, Purpose, ConsentPreset, ConsentState } from '@/types/consent';

export const DATA_CATEGORIES: DataItem[] = [
  {
    id: 'personal_info',
    category: 'personal_info',
    name: 'Personal Information',
    description: 'Basic identity and contact details',
    sensitivity: 'high',
    examples: ['Name', 'Email', 'Phone Number', 'Date of Birth', 'Address']
  },
  {
    id: 'health_records',
    category: 'health_records',
    name: 'Health Records',
    description: 'Medical history and health data',
    sensitivity: 'high',
    examples: ['Medical History', 'Prescriptions', 'Lab Results', 'Diagnoses', 'Allergies']
  },
  {
    id: 'location_data',
    category: 'location_data',
    name: 'Location Data',
    description: 'Your geographic location information',
    sensitivity: 'medium',
    examples: ['GPS Coordinates', 'City/State', 'Nearby Providers', 'Travel History']
  },
  {
    id: 'device_data',
    category: 'device_data',
    name: 'Device Data',
    description: 'Information about your device',
    sensitivity: 'low',
    examples: ['Device Model', 'OS Version', 'App Version', 'Screen Size', 'Language']
  },
  {
    id: 'usage_behavior',
    category: 'usage_behavior',
    name: 'Usage Behavior',
    description: 'How you interact with the app',
    sensitivity: 'medium',
    examples: ['Feature Usage', 'Session Duration', 'Click Patterns', 'Search History']
  }
];

export const PURPOSES: Purpose[] = [
  {
    id: 'core_functions',
    name: 'Core Functions',
    description: 'Essential features required for the app to work',
    required: true,
    examples: ['User Authentication', 'Health Tracking', 'Appointment Booking', 'Data Storage']
  },
  {
    id: 'service_improvement',
    name: 'Service Improvement',
    description: 'Enhance user experience and optimize features',
    required: false,
    examples: ['Algorithm Optimization', 'UX Research', 'Performance Monitoring', 'Bug Fixes']
  },
  {
    id: 'scientific_research',
    name: 'Scientific Research',
    description: 'Anonymized data for medical and public health research',
    required: false,
    examples: ['Disease Pattern Analysis', 'Treatment Effectiveness', 'Public Health Studies', 'Medical Research']
  },
  {
    id: 'commercial_use',
    name: 'Commercial Use',
    description: 'Marketing and third-party data sharing',
    required: false,
    examples: ['Personalized Ads', 'Third-party Sharing', 'Market Research', 'Partner Offers']
  }
];

export const CONSENT_PRESETS: Record<ConsentPreset, ConsentState> = {
  privacy_first: {
    'personal_info_core_functions': true,
    'personal_info_service_improvement': false,
    'personal_info_scientific_research': false,
    'personal_info_commercial_use': false,
    'health_records_core_functions': true,
    'health_records_service_improvement': false,
    'health_records_scientific_research': false,
    'health_records_commercial_use': false,
    'location_data_core_functions': true,
    'location_data_service_improvement': false,
    'location_data_scientific_research': false,
    'location_data_commercial_use': false,
    'device_data_core_functions': true,
    'device_data_service_improvement': false,
    'device_data_scientific_research': false,
    'device_data_commercial_use': false,
    'usage_behavior_core_functions': true,
    'usage_behavior_service_improvement': false,
    'usage_behavior_scientific_research': false,
    'usage_behavior_commercial_use': false,
  },
  balanced: {
    'personal_info_core_functions': true,
    'personal_info_service_improvement': true,
    'personal_info_scientific_research': false,
    'personal_info_commercial_use': false,
    'health_records_core_functions': true,
    'health_records_service_improvement': true,
    'health_records_scientific_research': true,
    'health_records_commercial_use': false,
    'location_data_core_functions': true,
    'location_data_service_improvement': true,
    'location_data_scientific_research': false,
    'location_data_commercial_use': false,
    'device_data_core_functions': true,
    'device_data_service_improvement': true,
    'device_data_scientific_research': false,
    'device_data_commercial_use': false,
    'usage_behavior_core_functions': true,
    'usage_behavior_service_improvement': true,
    'usage_behavior_scientific_research': false,
    'usage_behavior_commercial_use': false,
  },
  fully_open: {
    'personal_info_core_functions': true,
    'personal_info_service_improvement': true,
    'personal_info_scientific_research': true,
    'personal_info_commercial_use': true,
    'health_records_core_functions': true,
    'health_records_service_improvement': true,
    'health_records_scientific_research': true,
    'health_records_commercial_use': true,
    'location_data_core_functions': true,
    'location_data_service_improvement': true,
    'location_data_scientific_research': true,
    'location_data_commercial_use': true,
    'device_data_core_functions': true,
    'device_data_service_improvement': true,
    'device_data_scientific_research': true,
    'device_data_commercial_use': true,
    'usage_behavior_core_functions': true,
    'usage_behavior_service_improvement': true,
    'usage_behavior_scientific_research': true,
    'usage_behavior_commercial_use': true,
  }
};

export const SENSITIVITY_COLORS = {
  high: 'text-[oklch(var(--alert-red))]',
  medium: 'text-[oklch(var(--warning-yellow))]',
  low: 'text-[oklch(var(--safe-green))]'
};

export const SENSITIVITY_BG_COLORS = {
  high: 'bg-[oklch(var(--alert-red)/0.1)]',
  medium: 'bg-[oklch(var(--warning-yellow)/0.1)]',
  low: 'bg-[oklch(var(--safe-green)/0.1)]'
};
