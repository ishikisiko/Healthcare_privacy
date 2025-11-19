import type { DataCategory, DataPurpose } from '@/types/consent';

export interface PermissionImpact {
  dataCategory: DataCategory;
  purpose: DataPurpose;
  ifDenied: {
    unavailableFeatures: string[];
    limitedFeatures: string[];
    alternativeSolutions?: string[];
  };
  ifAllowed: {
    enabledFeatures: string[];
    benefits: string[];
  };
}

export const PERMISSION_IMPACTS: PermissionImpact[] = [
  {
    dataCategory: 'personal_info',
    purpose: 'core_functions',
    ifDenied: {
      unavailableFeatures: [
        'User authentication and login',
        'Profile management',
        'Appointment booking'
      ],
      limitedFeatures: [
        'Cannot save preferences',
        'Cannot receive notifications'
      ]
    },
    ifAllowed: {
      enabledFeatures: [
        'Secure account access',
        'Personalized experience',
        'Appointment scheduling'
      ],
      benefits: [
        'Quick login with saved credentials',
        'Receive important health reminders'
      ]
    }
  },
  {
    dataCategory: 'health_records',
    purpose: 'core_functions',
    ifDenied: {
      unavailableFeatures: [
        'Medical history review',
        'Prescription management',
        'Doctor consultations',
        'Lab result access'
      ],
      limitedFeatures: [
        'Cannot track health metrics',
        'Cannot share records with providers'
      ],
      alternativeSolutions: [
        'Manually enter health information each time',
        'Use paper records instead'
      ]
    },
    ifAllowed: {
      enabledFeatures: [
        'Complete health history access',
        'Medication tracking',
        'Seamless doctor visits'
      ],
      benefits: [
        'Better medical decisions',
        'Avoid medication conflicts',
        'Emergency access to critical info'
      ]
    }
  },
  {
    dataCategory: 'health_records',
    purpose: 'scientific_research',
    ifDenied: {
      unavailableFeatures: [],
      limitedFeatures: [
        'Cannot contribute to medical research',
        'Cannot help improve treatments'
      ],
      alternativeSolutions: [
        'App functions normally without this'
      ]
    },
    ifAllowed: {
      enabledFeatures: [
        'Anonymized data for research',
        'Disease pattern analysis'
      ],
      benefits: [
        'Help advance medical science',
        'Contribute to public health',
        'Support treatment development'
      ]
    }
  },
  {
    dataCategory: 'health_records',
    purpose: 'commercial_use',
    ifDenied: {
      unavailableFeatures: [],
      limitedFeatures: [
        'No personalized ads',
        'No third-party offers'
      ],
      alternativeSolutions: [
        'App works fully without this'
      ]
    },
    ifAllowed: {
      enabledFeatures: [
        'Targeted health product recommendations',
        'Partner service offers'
      ],
      benefits: [
        'Discover relevant health products',
        'Receive exclusive discounts'
      ]
    }
  },
  {
    dataCategory: 'location_data',
    purpose: 'core_functions',
    ifDenied: {
      unavailableFeatures: [
        'Find nearby hospitals',
        'Locate pharmacies',
        'Emergency services routing'
      ],
      limitedFeatures: [
        'Cannot auto-fill address',
        'Cannot track outdoor activities'
      ],
      alternativeSolutions: [
        'Manually enter your location',
        'Search by zip code'
      ]
    },
    ifAllowed: {
      enabledFeatures: [
        'Automatic facility finder',
        'GPS-based activity tracking',
        'Location-aware reminders'
      ],
      benefits: [
        'Quick access to nearby care',
        'Accurate fitness tracking',
        'Contextual health tips'
      ]
    }
  },
  {
    dataCategory: 'location_data',
    purpose: 'service_improvement',
    ifDenied: {
      unavailableFeatures: [],
      limitedFeatures: [
        'Less accurate recommendations',
        'Generic health tips'
      ],
      alternativeSolutions: [
        'Core features work normally'
      ]
    },
    ifAllowed: {
      enabledFeatures: [
        'Location-based optimization',
        'Regional health insights'
      ],
      benefits: [
        'Better local provider suggestions',
        'Area-specific health alerts'
      ]
    }
  },
  {
    dataCategory: 'usage_behavior',
    purpose: 'service_improvement',
    ifDenied: {
      unavailableFeatures: [],
      limitedFeatures: [
        'No personalized recommendations',
        'Generic user interface'
      ],
      alternativeSolutions: [
        'All features remain functional'
      ]
    },
    ifAllowed: {
      enabledFeatures: [
        'Personalized app experience',
        'Smart feature suggestions',
        'Optimized workflows'
      ],
      benefits: [
        'Faster access to frequent features',
        'Tailored health insights',
        'Improved app performance'
      ]
    }
  },
  {
    dataCategory: 'device_data',
    purpose: 'core_functions',
    ifDenied: {
      unavailableFeatures: [
        'App may not display correctly',
        'Push notifications disabled'
      ],
      limitedFeatures: [
        'Cannot optimize for your device',
        'May experience crashes'
      ]
    },
    ifAllowed: {
      enabledFeatures: [
        'Optimized display',
        'Reliable notifications',
        'Stable performance'
      ],
      benefits: [
        'Better user experience',
        'Fewer technical issues',
        'Timely health alerts'
      ]
    }
  }
];

export function getPermissionImpact(
  dataCategory: DataCategory,
  purpose: DataPurpose
): PermissionImpact | undefined {
  return PERMISSION_IMPACTS.find(
    impact => impact.dataCategory === dataCategory && impact.purpose === purpose
  );
}
