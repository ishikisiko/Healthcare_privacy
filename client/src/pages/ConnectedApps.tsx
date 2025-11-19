import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Smartphone, CheckCircle2, XCircle, Clock, Trash2 } from 'lucide-react';
import { useConsent } from '@/contexts/ConsentContext';
import { VERTICAL_APPS } from '@/data/verticalApps';
import { DATA_CATEGORIES, PURPOSES } from '@/data/consentData';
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
import { toast } from 'sonner';

export default function ConnectedApps() {
  const { consentState, consentHistory, updateConsent } = useConsent();

  // Calculate app statistics
  const getAppStats = (appId: string) => {
    const appHistory = consentHistory.filter(h => 
      h.description.toLowerCase().includes(VERTICAL_APPS.find(a => a.id === appId)?.name.toLowerCase() || '')
    );
    
    const lastAccess = appHistory.length > 0 ? appHistory[0].timestamp : null;
    
    // Count granted permissions for this app
    let grantedCount = 0;
    let totalCount = 0;
    
    DATA_CATEGORIES.forEach(category => {
      PURPOSES.forEach(purpose => {
        totalCount++;
        const key = `${category.category}_${purpose.id}`;
        if (consentState[key]) {
          grantedCount++;
        }
      });
    });
    
    return {
      grantedCount,
      totalCount,
      lastAccess,
      historyCount: appHistory.length
    };
  };

  const handleRevokeAll = (appId: string, appName: string) => {
    // Revoke all permissions
    DATA_CATEGORIES.forEach(category => {
      PURPOSES.forEach(purpose => {
        if (!purpose.required) {
          updateConsent(category.category, purpose.id, false);
        }
      });
    });
    
    toast.success(`All permissions revoked for ${appName}`);
  };

  return (
    <div className="min-h-full bg-gradient-to-b from-primary/5 to-background pb-6">
      {/* Header */}
      <div className="bg-primary text-primary-foreground px-6 pt-8 pb-8 rounded-b-3xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
            <Smartphone className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Connected Apps</h1>
            <p className="text-sm opacity-90">Manage {VERTICAL_APPS.length} medical applications</p>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-4 space-y-4">
        {VERTICAL_APPS.map((app) => {
          const stats = getAppStats(app.id);
          const permissionPercentage = Math.round((stats.grantedCount / stats.totalCount) * 100);
          
          return (
            <Card key={app.id} className="p-4 shadow-lg">
              {/* App Header */}
              <div className="flex items-start gap-4 mb-4">
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ backgroundColor: `${app.color}20` }}
                >
                  {app.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-foreground mb-1">{app.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{app.description}</p>
                  <Badge 
                    variant="outline" 
                    className="text-xs"
                    style={{ 
                      borderColor: app.color,
                      color: app.color
                    }}
                  >
                    {app.category.replace('_', ' ').toUpperCase()}
                  </Badge>
                </div>
              </div>

              {/* Permission Status */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Permissions Granted</span>
                  <span className="text-sm font-semibold text-foreground">
                    {stats.grantedCount} / {stats.totalCount}
                  </span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ 
                      width: `${permissionPercentage}%`,
                      backgroundColor: app.color
                    }}
                  />
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-accent/50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Last Access</span>
                  </div>
                  <p className="text-sm font-semibold text-foreground">
                    {stats.lastAccess ? formatTimeAgo(stats.lastAccess) : 'Never'}
                  </p>
                </div>
                <div className="bg-accent/50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle2 className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Total Requests</span>
                  </div>
                  <p className="text-sm font-semibold text-foreground">
                    {stats.historyCount}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full border-destructive/50 text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Revoke All Permissions
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="max-w-[90%] rounded-2xl">
                  <AlertDialogHeader>
                    <AlertDialogTitle>Revoke All Permissions?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will revoke all optional permissions for {app.name}. The app may not function properly until you grant permissions again. Required permissions cannot be revoked.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction 
                      onClick={() => handleRevokeAll(app.id, app.name)}
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    >
                      Revoke All
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </Card>
          );
        })}
      </div>

      {/* Info Card */}
      <div className="px-6 mt-6">
        <Card className="p-4 bg-accent/50">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Smartphone className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-sm text-foreground mb-1">
                Centralized Control
              </h3>
              <p className="text-xs text-muted-foreground">
                HealthGuard acts as your central consent management hub. All connected apps must request permission through this system before accessing your data.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return 'Just now';
}
