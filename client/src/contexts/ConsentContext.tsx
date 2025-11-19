import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { ConsentState, ConsentHistory, DataAccessLog, ConsentPreset, DataCategory, DataPurpose } from '@/types/consent';
import type { PermissionDecision } from '@/types/verticalApps';
import { CONSENT_PRESETS } from '@/data/consentData';

interface ConsentContextType {
  consentState: ConsentState;
  consentHistory: ConsentHistory[];
  dataAccessLogs: DataAccessLog[];
  hasCompletedOnboarding: boolean;
  updateConsent: (dataCategory: DataCategory, purpose: DataPurpose, value: boolean) => void;
  applyPreset: (preset: ConsentPreset) => void;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
  handlePermissionDecision: (appName: string, dataCategory: DataCategory, purpose: DataPurpose, decision: PermissionDecision) => void;
}

const ConsentContext = createContext<ConsentContextType | undefined>(undefined);

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consentState, setConsentState] = useState<ConsentState>(() => {
    const saved = localStorage.getItem('healthguard_consent');
    return saved ? JSON.parse(saved) : {};
  });

  const [consentHistory, setConsentHistory] = useState<ConsentHistory[]>(() => {
    const saved = localStorage.getItem('healthguard_consent_history');
    return saved ? JSON.parse(saved).map((h: any) => ({ ...h, timestamp: new Date(h.timestamp) })) : [];
  });

  const [dataAccessLogs] = useState<DataAccessLog[]>(() => {
    // Mock data access logs for demonstration
    const now = new Date();
    return [
      {
        id: '1',
        timestamp: new Date(now.getTime() - 1000 * 60 * 30), // 30 min ago
        dataCategory: 'health_records',
        purpose: 'core_functions',
        accessor: 'HealthGuard Core System',
        description: 'Accessed health records for appointment booking'
      },
      {
        id: '2',
        timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 2), // 2 hours ago
        dataCategory: 'location_data',
        purpose: 'core_functions',
        accessor: 'HealthGuard Location Service',
        description: 'Retrieved location to find nearby healthcare providers'
      },
      {
        id: '3',
        timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 24), // 1 day ago
        dataCategory: 'usage_behavior',
        purpose: 'service_improvement',
        accessor: 'HealthGuard Analytics',
        description: 'Analyzed app usage patterns for UX optimization'
      },
      {
        id: '4',
        timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 48), // 2 days ago
        dataCategory: 'personal_info',
        purpose: 'core_functions',
        accessor: 'HealthGuard Authentication',
        description: 'Verified identity for secure login'
      }
    ];
  });

  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(() => {
    return localStorage.getItem('healthguard_onboarding_complete') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('healthguard_consent', JSON.stringify(consentState));
  }, [consentState]);

  useEffect(() => {
    localStorage.setItem('healthguard_consent_history', JSON.stringify(consentHistory));
  }, [consentHistory]);

  useEffect(() => {
    localStorage.setItem('healthguard_onboarding_complete', String(hasCompletedOnboarding));
  }, [hasCompletedOnboarding]);

  const updateConsent = (dataCategory: DataCategory, purpose: DataPurpose, value: boolean) => {
    const key = `${dataCategory}_${purpose}`;
    const oldValue = consentState[key];
    
    setConsentState(prev => ({
      ...prev,
      [key]: value
    }));

    // Add to history
    const historyEntry: ConsentHistory = {
      id: Date.now().toString(),
      timestamp: new Date(),
      action: value ? 'granted' : 'revoked',
      dataCategory,
      purpose,
      description: `${value ? 'Granted' : 'Revoked'} ${dataCategory} for ${purpose}`
    };

    setConsentHistory(prev => [historyEntry, ...prev]);
  };

  const applyPreset = (preset: ConsentPreset) => {
    const presetState = CONSENT_PRESETS[preset];
    setConsentState(presetState);

    // Add history entry for preset application
    const historyEntry: ConsentHistory = {
      id: Date.now().toString(),
      timestamp: new Date(),
      action: 'modified',
      dataCategory: 'personal_info', // placeholder
      purpose: 'core_functions', // placeholder
      description: `Applied "${preset.replace('_', ' ')}" preset`
    };

    setConsentHistory(prev => [historyEntry, ...prev]);
  };

  const completeOnboarding = () => {
    setHasCompletedOnboarding(true);
  };

  const resetOnboarding = () => {
    setHasCompletedOnboarding(false);
    setConsentState({});
    setConsentHistory([]);
  };

  const handlePermissionDecision = (
    appName: string,
    dataCategory: DataCategory,
    purpose: DataPurpose,
    decision: PermissionDecision
  ) => {
    const key = `${dataCategory}_${purpose}`;
    
    // Update consent state based on decision
    if (decision === 'always_allow') {
      setConsentState(prev => ({
        ...prev,
        [key]: true
      }));
    } else if (decision === 'deny') {
      setConsentState(prev => ({
        ...prev,
        [key]: false
      }));
    }
    // For 'allow_once', we don't update the permanent state

    // Add to history
    const historyEntry: ConsentHistory = {
      id: Date.now().toString(),
      timestamp: new Date(),
      action: decision === 'deny' ? 'revoked' : 'granted',
      dataCategory,
      purpose,
      description: `${appName}: ${decision === 'always_allow' ? 'Always allowed' : decision === 'allow_once' ? 'Allowed once' : 'Denied'} ${dataCategory} for ${purpose}`
    };

    setConsentHistory(prev => [historyEntry, ...prev]);
  };

  return (
    <ConsentContext.Provider
      value={{
        consentState,
        consentHistory,
        dataAccessLogs,
        hasCompletedOnboarding,
        updateConsent,
        applyPreset,
        completeOnboarding,
        resetOnboarding,
        handlePermissionDecision
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  const context = useContext(ConsentContext);
  if (!context) {
    throw new Error('useConsent must be used within ConsentProvider');
  }
  return context;
}
