import { useState } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { AlertCircle, CheckCircle2, XCircle, Clock, ChevronDown, ChevronUp, AlertTriangle, Lightbulb } from 'lucide-react';
import type { PermissionRequest, PermissionDecision } from '@/types/verticalApps';
import { DATA_CATEGORIES, PURPOSES, SENSITIVITY_COLORS, SENSITIVITY_BG_COLORS } from '@/data/consentData';
import { getPermissionImpact } from '@/data/permissionImpacts';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

interface PermissionRequestModalProps {
  request: PermissionRequest | null;
  open: boolean;
  onDecision: (decision: PermissionDecision) => void;
  onClose: () => void;
}

export default function PermissionRequestModal({
  request,
  open,
  onDecision,
  onClose
}: PermissionRequestModalProps) {
  const [showImpact, setShowImpact] = useState(false);
  
  if (!request) return null;

  const dataCategory = DATA_CATEGORIES.find(c => c.category === request.dataCategory);
  const purpose = PURPOSES.find(p => p.id === request.purpose);
  const impact = getPermissionImpact(request.dataCategory, request.purpose);

  const handleDecision = (decision: PermissionDecision) => {
    onDecision(decision);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-[90%] rounded-2xl p-0 overflow-hidden">
        {/* App Header */}
        <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground p-6">
          <div className="flex items-center gap-4 mb-3">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-3xl">
              {request.appIcon}
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold">{request.appName}</h2>
              <p className="text-sm opacity-90">Requesting Permission</p>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-sm font-medium mb-1">Current Action:</p>
            <p className="text-base">{request.context}</p>
          </div>
        </div>

        {/* Permission Details */}
        <div className="p-6 space-y-4">
          {/* Data Category */}
          <Card className="p-4 bg-accent/50">
            <div className="flex items-start gap-3">
              <div className={`w-3 h-3 rounded-full mt-1 flex-shrink-0 ${
                dataCategory?.sensitivity === 'high' ? 'bg-[oklch(var(--alert-red))]' :
                dataCategory?.sensitivity === 'medium' ? 'bg-[oklch(var(--warning-yellow))]' :
                'bg-[oklch(var(--safe-green))]'
              }`} />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-foreground">{dataCategory?.name}</h3>
                  {dataCategory && (
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      SENSITIVITY_BG_COLORS[dataCategory.sensitivity]
                    } ${SENSITIVITY_COLORS[dataCategory.sensitivity]}`}>
                      {dataCategory.sensitivity.toUpperCase()}
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{dataCategory?.description}</p>
              </div>
            </div>
          </Card>

          {/* Purpose */}
          <Card className="p-4">
            <div className="flex items-start gap-3">
              <div className={`w-3 h-3 rounded-full mt-1 flex-shrink-0 ${
                purpose?.required ? 'bg-primary' : 'bg-muted-foreground'
              }`} />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-foreground">{purpose?.name}</h3>
                  {purpose && (
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      purpose.required
                        ? 'bg-primary/10 text-primary'
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {purpose.required ? 'REQUIRED' : 'OPTIONAL'}
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{purpose?.description}</p>
              </div>
            </div>
          </Card>

          {/* Reason */}
          <Card className="p-4 bg-primary/5 border-primary/20">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-sm text-foreground mb-1">Why this is needed:</h3>
                <p className="text-sm text-muted-foreground">{request.reason}</p>
              </div>
            </div>
          </Card>

          {/* Impact Preview */}
          {impact && (
            <Collapsible open={showImpact} onOpenChange={setShowImpact}>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" className="w-full justify-between p-3 h-auto">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-destructive" />
                    <span className="text-sm font-semibold">What happens if I deny?</span>
                  </div>
                  {showImpact ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-3 mt-2">
                {/* If Denied */}
                <Card className="p-3 bg-destructive/5 border-destructive/20">
                  <h4 className="text-sm font-semibold text-destructive mb-2 flex items-center gap-2">
                    <XCircle className="w-4 h-4" />
                    If You Deny
                  </h4>
                  {impact.ifDenied.unavailableFeatures.length > 0 && (
                    <div className="mb-2">
                      <p className="text-xs font-medium text-foreground mb-1">Unavailable Features:</p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        {impact.ifDenied.unavailableFeatures.map((feature, i) => (
                          <li key={i} className="flex items-start gap-1">
                            <span className="text-destructive mt-0.5">•</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {impact.ifDenied.alternativeSolutions && (
                    <div className="mt-2 pt-2 border-t border-destructive/20">
                      <p className="text-xs font-medium text-foreground mb-1 flex items-center gap-1">
                        <Lightbulb className="w-3 h-3" />
                        Alternatives:
                      </p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        {impact.ifDenied.alternativeSolutions.map((solution, i) => (
                          <li key={i}>• {solution}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Card>

                {/* If Allowed */}
                <Card className="p-3 bg-[oklch(var(--safe-green)/0.1)] border-[oklch(var(--safe-green)/0.3)]">
                  <h4 className="text-sm font-semibold text-[oklch(var(--safe-green))] mb-2 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    If You Allow
                  </h4>
                  <div className="mb-2">
                    <p className="text-xs font-medium text-foreground mb-1">Enabled Features:</p>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      {impact.ifAllowed.enabledFeatures.map((feature, i) => (
                        <li key={i} className="flex items-start gap-1">
                          <span className="text-[oklch(var(--safe-green))] mt-0.5">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-2 pt-2 border-t border-[oklch(var(--safe-green)/0.2)]">
                    <p className="text-xs font-medium text-foreground mb-1">Benefits:</p>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      {impact.ifAllowed.benefits.map((benefit, i) => (
                        <li key={i}>• {benefit}</li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </CollapsibleContent>
            </Collapsible>
          )}

          {/* Decision Buttons */}
          <div className="space-y-2 pt-2">
            <Button
              onClick={() => handleDecision('always_allow')}
              className="w-full h-auto py-4 bg-[oklch(var(--safe-green))] hover:bg-[oklch(var(--safe-green)/0.9)] text-white"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5" />
                <div className="text-left">
                  <div className="font-semibold">Always Allow</div>
                  <div className="text-xs opacity-90">Grant permanent access for this app</div>
                </div>
              </div>
            </Button>

            <Button
              onClick={() => handleDecision('allow_once')}
              variant="outline"
              className="w-full h-auto py-4 border-2"
            >
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5" />
                <div className="text-left">
                  <div className="font-semibold">Allow Once</div>
                  <div className="text-xs text-muted-foreground">Grant access for this session only</div>
                </div>
              </div>
            </Button>

            <Button
              onClick={() => handleDecision('deny')}
              variant="outline"
              className="w-full h-auto py-4 border-2 border-destructive/50 hover:bg-destructive/10"
            >
              <div className="flex items-center gap-3">
                <XCircle className="w-5 h-5 text-destructive" />
                <div className="text-left">
                  <div className="font-semibold text-destructive">Deny</div>
                  <div className="text-xs text-muted-foreground">Reject this permission request</div>
                </div>
              </div>
            </Button>
          </div>

          {/* Info Footer */}
          <p className="text-xs text-center text-muted-foreground pt-2">
            You can change this decision anytime in Privacy Center
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
