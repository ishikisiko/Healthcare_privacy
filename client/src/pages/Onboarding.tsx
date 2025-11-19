import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Shield, Eye, Sliders, CheckCircle2, ArrowRight } from 'lucide-react';
import { useConsent } from '@/contexts/ConsentContext';
import { DATA_CATEGORIES, PURPOSES, SENSITIVITY_COLORS, SENSITIVITY_BG_COLORS } from '@/data/consentData';
import { Switch } from '@/components/ui/switch';
import type { ConsentPreset } from '@/types/consent';

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const { applyPreset, completeOnboarding, updateConsent } = useConsent();

  const steps = [
    <WelcomeStep key="welcome" onNext={() => setStep(1)} />,
    <DataTransparencyStep key="transparency" onNext={() => setStep(2)} />,
    <PurposeClarityStep key="purpose" onNext={() => setStep(3)} />,
    <GranularConsentStep key="consent" onComplete={() => {
      completeOnboarding();
    }} />
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Progress Bar */}
      <div className="flex gap-1 p-4">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors ${
              i <= step ? 'bg-primary' : 'bg-muted'
            }`}
          />
        ))}
      </div>

      {/* Step Content */}
      <div className="flex-1 overflow-y-auto">
        {steps[step]}
      </div>
    </div>
  );
}

function WelcomeStep({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-6 text-center">
      <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-6">
        <Shield className="w-12 h-12 text-primary" />
      </div>
      <h1 className="text-3xl font-bold text-foreground mb-4">
        Welcome to HealthGuard
      </h1>
      <p className="text-lg text-muted-foreground mb-8 max-w-sm">
        We believe in <span className="font-semibold text-primary">transparent</span> and{' '}
        <span className="font-semibold text-primary">user-controlled</span> data management.
      </p>
      <p className="text-base text-muted-foreground mb-12">
        Let's take a moment to understand what data we collect and how you can control it.
      </p>
      <Button onClick={onNext} size="lg" className="w-full max-w-xs">
        Get Started
        <ArrowRight className="ml-2 w-5 h-5" />
      </Button>
    </div>
  );
}

function DataTransparencyStep({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex flex-col h-full px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
          <Eye className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground">Data Transparency</h2>
          <p className="text-sm text-muted-foreground">See exactly what we collect</p>
        </div>
      </div>

      <div className="flex-1 space-y-3 mb-6">
        {DATA_CATEGORIES.map((category) => (
          <Card key={category.id} className="p-4">
            <div className="flex items-start gap-3">
              <div className={`w-3 h-3 rounded-full mt-1 ${
                category.sensitivity === 'high' ? 'bg-[oklch(var(--alert-red))]' :
                category.sensitivity === 'medium' ? 'bg-[oklch(var(--warning-yellow))]' :
                'bg-[oklch(var(--safe-green))]'
              }`} />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-foreground">{category.name}</h3>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    SENSITIVITY_BG_COLORS[category.sensitivity]
                  } ${SENSITIVITY_COLORS[category.sensitivity]}`}>
                    {category.sensitivity.toUpperCase()}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{category.description}</p>
                <div className="flex flex-wrap gap-1">
                  {category.examples.slice(0, 3).map((example, i) => (
                    <span key={i} className="text-xs bg-muted px-2 py-1 rounded">
                      {example}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Button onClick={onNext} size="lg" className="w-full">
        Continue
        <ArrowRight className="ml-2 w-5 h-5" />
      </Button>
    </div>
  );
}

function PurposeClarityStep({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex flex-col h-full px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
          <Sliders className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground">Purpose Clarity</h2>
          <p className="text-sm text-muted-foreground">Understand how data is used</p>
        </div>
      </div>

      <div className="flex-1 space-y-3 mb-6">
        {PURPOSES.map((purpose) => (
          <Card key={purpose.id} className="p-4">
            <div className="flex items-start gap-3">
              <div className={`w-3 h-3 rounded-full mt-1 ${
                purpose.required ? 'bg-primary' : 'bg-muted-foreground'
              }`} />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-foreground">{purpose.name}</h3>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    purpose.required
                      ? 'bg-primary/10 text-primary'
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    {purpose.required ? 'REQUIRED' : 'OPTIONAL'}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{purpose.description}</p>
                <div className="flex flex-wrap gap-1">
                  {purpose.examples.slice(0, 2).map((example, i) => (
                    <span key={i} className="text-xs bg-muted px-2 py-1 rounded">
                      {example}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Button onClick={onNext} size="lg" className="w-full">
        Continue
        <ArrowRight className="ml-2 w-5 h-5" />
      </Button>
    </div>
  );
}

function GranularConsentStep({ onComplete }: { onComplete: () => void }) {
  const { applyPreset } = useConsent();
  const [selectedPreset, setSelectedPreset] = useState<ConsentPreset>('balanced');

  const presets = [
    {
      id: 'privacy_first' as ConsentPreset,
      name: 'Privacy First',
      description: 'Only essential data collection',
      icon: '🔒'
    },
    {
      id: 'balanced' as ConsentPreset,
      name: 'Balanced',
      description: 'Recommended for most users',
      icon: '⚖️'
    },
    {
      id: 'fully_open' as ConsentPreset,
      name: 'Fully Open',
      description: 'Help us improve with all data',
      icon: '🌐'
    }
  ];

  const handleComplete = () => {
    applyPreset(selectedPreset);
    onComplete();
  };

  return (
    <div className="flex flex-col h-full px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground">Choose Your Preset</h2>
          <p className="text-sm text-muted-foreground">You can customize later</p>
        </div>
      </div>

      <div className="flex-1 space-y-3 mb-6">
        {presets.map((preset) => (
          <Card
            key={preset.id}
            className={`p-4 cursor-pointer transition-all ${
              selectedPreset === preset.id
                ? 'border-primary bg-primary/5'
                : 'hover:border-primary/50'
            }`}
            onClick={() => setSelectedPreset(preset.id)}
          >
            <div className="flex items-center gap-4">
              <div className="text-3xl">{preset.icon}</div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground mb-1">{preset.name}</h3>
                <p className="text-sm text-muted-foreground">{preset.description}</p>
              </div>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                selectedPreset === preset.id
                  ? 'border-primary bg-primary'
                  : 'border-muted-foreground'
              }`}>
                {selectedPreset === preset.id && (
                  <div className="w-2 h-2 rounded-full bg-white" />
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      <p className="text-sm text-muted-foreground text-center mb-4">
        Don't worry! You can change individual permissions anytime in the Privacy Center.
      </p>

      <Button onClick={handleComplete} size="lg" className="w-full">
        Complete Setup
        <CheckCircle2 className="ml-2 w-5 h-5" />
      </Button>
    </div>
  );
}
