import type { VerticalApp, PermissionRequest } from '@/types/verticalApps';

export const VERTICAL_APPS: VerticalApp[] = [
  {
    id: 'telehealth_pro',
    name: 'TeleHealth Pro',
    description: 'Virtual doctor consultations and video appointments',
    icon: '🩺',
    category: 'telemedicine',
    color: 'oklch(0.60 0.20 25)' // Red
  },
  {
    id: 'fitness_tracker',
    name: 'FitLife Tracker',
    description: 'Activity tracking and wellness monitoring',
    icon: '💪',
    category: 'fitness',
    color: 'oklch(0.55 0.12 160)' // Green
  },
  {
    id: 'pharmacy_connect',
    name: 'PharmacyConnect',
    description: 'Prescription management and medication delivery',
    icon: '💊',
    category: 'pharmacy',
    color: 'oklch(0.75 0.15 80)' // Yellow
  },
  {
    id: 'lab_results',
    name: 'LabResults+',
    description: 'Medical test results and lab report access',
    icon: '🔬',
    category: 'lab',
    color: 'oklch(0.55 0.15 260)' // Purple
  },
  {
    id: 'health_insurance',
    name: 'HealthInsure',
    description: 'Insurance claims and coverage management',
    icon: '🛡️',
    category: 'insurance',
    color: 'oklch(0.35 0.08 240)' // Blue
  }
];

// Simulated permission request scenarios
export const PERMISSION_SCENARIOS: Omit<PermissionRequest, 'id' | 'timestamp'>[] = [
  {
    appId: 'telehealth_pro',
    appName: 'TeleHealth Pro',
    appIcon: '🩺',
    dataCategory: 'health_records',
    purpose: 'core_functions',
    context: 'Starting video consultation with Dr. Sarah Johnson',
    reason: 'The doctor needs to review your medical history before the appointment'
  },
  {
    appId: 'fitness_tracker',
    appName: 'FitLife Tracker',
    appIcon: '💪',
    dataCategory: 'location_data',
    purpose: 'core_functions',
    context: 'Tracking your morning run',
    reason: 'GPS data is needed to map your running route and calculate distance'
  },
  {
    appId: 'pharmacy_connect',
    appName: 'PharmacyConnect',
    appIcon: '💊',
    dataCategory: 'health_records',
    purpose: 'core_functions',
    context: 'Processing prescription refill request',
    reason: 'Pharmacy needs to verify your prescription history and allergies'
  },
  {
    appId: 'lab_results',
    appName: 'LabResults+',
    appIcon: '🔬',
    dataCategory: 'personal_info',
    purpose: 'core_functions',
    context: 'Retrieving your latest blood test results',
    reason: 'Identity verification required to access sensitive lab reports'
  },
  {
    appId: 'health_insurance',
    appName: 'HealthInsure',
    appIcon: '🛡️',
    dataCategory: 'health_records',
    purpose: 'commercial_use',
    context: 'Analyzing claim patterns for premium calculation',
    reason: 'Insurance provider wants to review your medical history for risk assessment'
  },
  {
    appId: 'fitness_tracker',
    appName: 'FitLife Tracker',
    appIcon: '💪',
    dataCategory: 'usage_behavior',
    purpose: 'service_improvement',
    context: 'Personalizing your workout recommendations',
    reason: 'App wants to analyze your exercise patterns to suggest better routines'
  },
  {
    appId: 'telehealth_pro',
    appName: 'TeleHealth Pro',
    appIcon: '🩺',
    dataCategory: 'location_data',
    purpose: 'core_functions',
    context: 'Finding nearby healthcare facilities',
    reason: 'Location needed to show available clinics and hospitals near you'
  },
  {
    appId: 'pharmacy_connect',
    appName: 'PharmacyConnect',
    appIcon: '💊',
    dataCategory: 'personal_info',
    purpose: 'commercial_use',
    context: 'Sending promotional offers',
    reason: 'Pharmacy wants to send personalized medication discounts and health tips'
  }
];

export function getRandomPermissionRequest(): PermissionRequest {
  const scenario = PERMISSION_SCENARIOS[Math.floor(Math.random() * PERMISSION_SCENARIOS.length)];
  return {
    ...scenario,
    id: `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    timestamp: new Date()
  };
}
