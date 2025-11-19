import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Shield, ChevronRight, Info } from 'lucide-react';
import { useConsent } from '@/contexts/ConsentContext';
import { DATA_CATEGORIES, PURPOSES, SENSITIVITY_COLORS, SENSITIVITY_BG_COLORS, CONSENT_PRESETS } from '@/data/consentData';
import type { DataCategory, DataPurpose, ConsentPreset } from '@/types/consent';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function Privacy() {
  const { consentState, updateConsent, applyPreset } = useConsent();
  const [showPresets, setShowPresets] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<DataCategory | null>(null);

  const handlePresetSelect = (preset: ConsentPreset) => {
    applyPreset(preset);
    setShowPresets(false);
  };

  return (
    <div className="min-h-full bg-gradient-to-b from-primary/5 to-background pb-6">
      {/* Header */}
      <div className="bg-primary text-primary-foreground px-6 pt-8 pb-8 rounded-b-3xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Privacy Center</h1>
            <p className="text-sm opacity-90">Manage your data permissions</p>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-4">
        {/* Preset Selector */}
        <Card className="p-4 mb-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-foreground mb-1">Quick Presets</h3>
              <p className="text-xs text-muted-foreground">Apply pre-configured settings</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowPresets(true)}
            >
              Choose
            </Button>
          </div>
        </Card>

        {/* Data Categories */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Data Categories</h2>
          {DATA_CATEGORIES.map((category) => (
            <Card
              key={category.id}
              className="p-4 cursor-pointer hover:bg-accent transition-colors"
              onClick={() => setSelectedCategory(category.category)}
            >
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full flex-shrink-0 ${
                  category.sensitivity === 'high' ? 'bg-[oklch(var(--alert-red))]' :
                  category.sensitivity === 'medium' ? 'bg-[oklch(var(--warning-yellow))]' :
                  'bg-[oklch(var(--safe-green))]'
                }`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-foreground">{category.name}</h3>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      SENSITIVITY_BG_COLORS[category.sensitivity]
                    } ${SENSITIVITY_COLORS[category.sensitivity]}`}>
                      {category.sensitivity.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Preset Selection Dialog */}
      <Dialog open={showPresets} onOpenChange={setShowPresets}>
        <DialogContent className="max-w-[90%] rounded-2xl">
          <DialogHeader>
            <DialogTitle>Choose a Preset</DialogTitle>
            <DialogDescription>
              Select a pre-configured privacy setting
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 mt-4">
            {[
              { id: 'privacy_first' as ConsentPreset, name: 'Privacy First', icon: '🔒', desc: 'Only essential data' },
              { id: 'balanced' as ConsentPreset, name: 'Balanced', icon: '⚖️', desc: 'Recommended' },
              { id: 'fully_open' as ConsentPreset, name: 'Fully Open', icon: '🌐', desc: 'All permissions' }
            ].map((preset) => (
              <Card
                key={preset.id}
                className="p-4 cursor-pointer hover:bg-accent transition-colors"
                onClick={() => handlePresetSelect(preset.id)}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{preset.icon}</span>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{preset.name}</h3>
                    <p className="text-sm text-muted-foreground">{preset.desc}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Category Detail Dialog */}
      <Dialog open={!!selectedCategory} onOpenChange={() => setSelectedCategory(null)}>
        <DialogContent className="max-w-[90%] max-h-[80vh] overflow-y-auto rounded-2xl">
          {selectedCategory && (
            <>
              <DialogHeader>
                <DialogTitle>
                  {DATA_CATEGORIES.find(c => c.category === selectedCategory)?.name}
                </DialogTitle>
                <DialogDescription>
                  Manage permissions for this data category
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                {PURPOSES.map((purpose) => {
                  const key = `${selectedCategory}_${purpose.id}`;
                  const isEnabled = consentState[key] || false;
                  
                  return (
                    <Card key={purpose.id} className="p-4">
                      <div className="flex items-start gap-3">
                        <Switch
                          checked={isEnabled}
                          onCheckedChange={(checked) => 
                            updateConsent(selectedCategory, purpose.id, checked)
                          }
                          disabled={purpose.required}
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-sm text-foreground">
                              {purpose.name}
                            </h3>
                            {purpose.required && (
                              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                                REQUIRED
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground mb-2">
                            {purpose.description}
                          </p>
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
                  );
                })}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
