import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Settings as SettingsIcon, RotateCcw, Download, Info, ChevronRight } from 'lucide-react';
import { useConsent } from '@/contexts/ConsentContext';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export default function SettingsPage() {
  const { resetOnboarding, consentState, consentHistory } = useConsent();

  const handleReset = () => {
    resetOnboarding();
    toast.success('Settings reset successfully');
  };

  const handleExport = () => {
    const data = {
      consentState,
      consentHistory,
      exportedAt: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `healthguard-consent-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success('Consent data exported successfully');
  };

  return (
    <div className="min-h-full bg-gradient-to-b from-primary/5 to-background pb-6">
      {/* Header */}
      <div className="bg-primary text-primary-foreground px-6 pt-8 pb-8 rounded-b-3xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
            <SettingsIcon className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Settings</h1>
            <p className="text-sm opacity-90">Manage your preferences</p>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-4 space-y-6">
        {/* App Info */}
        <Card className="shadow-lg">
          <div className="p-4 border-b">
            <h2 className="font-semibold text-foreground">About HealthGuard</h2>
          </div>
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Version</span>
              <span className="text-sm font-medium text-foreground">1.0.0</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Build</span>
              <span className="text-sm font-medium text-foreground">Prototype</span>
            </div>
          </div>
        </Card>

        {/* Data Management */}
        <Card className="shadow-lg">
          <div className="p-4 border-b">
            <h2 className="font-semibold text-foreground">Data Management</h2>
          </div>
          <div className="p-4 space-y-3">
            <button
              onClick={handleExport}
              className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Download className="w-4 h-4 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-foreground">Export Consent Data</p>
                  <p className="text-xs text-muted-foreground">Download your consent history</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-destructive/10 flex items-center justify-center">
                      <RotateCcw className="w-4 h-4 text-destructive" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-foreground">Reset All Settings</p>
                      <p className="text-xs text-muted-foreground">Clear all consent data</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </button>
              </AlertDialogTrigger>
              <AlertDialogContent className="max-w-[90%] rounded-2xl">
                <AlertDialogHeader>
                  <AlertDialogTitle>Reset All Settings?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will clear all your consent preferences and history. You'll need to go through the onboarding process again. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleReset} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                    Reset
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </Card>

        {/* Info Card */}
        <Card className="p-4 bg-accent/50">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Info className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-sm text-foreground mb-1">
                Dynamic Consent System
              </h3>
              <p className="text-xs text-muted-foreground">
                This is a prototype demonstrating ethical AI data consent management. Based on research by Longpre et al., Andreotta et al., and Hannah Arendt's theory on public-private boundaries.
              </p>
            </div>
          </div>
        </Card>

        {/* Footer */}
        <div className="text-center py-4">
          <p className="text-xs text-muted-foreground">
            HealthGuard Dynamic Consent System
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            © 2024 • Prototype Version
          </p>
        </div>
      </div>
    </div>
  );
}
