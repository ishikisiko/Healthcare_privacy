import { useState, useMemo } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, Eye, Clock, TrendingUp, AlertCircle, Smartphone, BarChart3 } from 'lucide-react';
import { useConsent } from '@/contexts/ConsentContext';
import { Link } from 'wouter';
import { DATA_CATEGORIES, PURPOSES } from '@/data/consentData';
import { VERTICAL_APPS, getRandomPermissionRequest } from '@/data/verticalApps';
import PermissionRequestModal from '@/components/PermissionRequestModal';
import type { PermissionRequest, PermissionDecision } from '@/types/verticalApps';
import { toast } from 'sonner';

export default function Home() {
  const { consentState, dataAccessLogs, handlePermissionDecision } = useConsent();
  const [currentRequest, setCurrentRequest] = useState<PermissionRequest | null>(null);
  const [showRequestModal, setShowRequestModal] = useState(false);

  // Calculate consent statistics
  const totalPermissions = DATA_CATEGORIES.length * PURPOSES.length;
  const grantedPermissions = Object.values(consentState).filter(Boolean).length;
  const consentPercentage = Math.round((grantedPermissions / totalPermissions) * 100);

  // Get recent access logs
  const recentLogs = dataAccessLogs.slice(0, 3);

  // Calculate data category statistics
  const categoryStats = useMemo(() => {
    const stats = DATA_CATEGORIES.map(category => {
      let granted = 0;
      let total = 0;
      
      PURPOSES.forEach(purpose => {
        total++;
        const key = `${category.category}_${purpose.id}`;
        if (consentState[key]) {
          granted++;
        }
      });
      
      return {
        category: category.name,
        granted,
        total,
        percentage: Math.round((granted / total) * 100),
        color: category.sensitivity === 'high' ? 'oklch(var(--alert-red))' :
               category.sensitivity === 'medium' ? 'oklch(var(--warning-yellow))' :
               'oklch(var(--safe-green))'
      };
    });
    
    return stats.sort((a, b) => b.percentage - a.percentage);
  }, [consentState]);

  // Calculate 7-day access trend (simulated)
  const accessTrend = useMemo(() => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map((day, index) => ({
      day,
      count: Math.floor(Math.random() * 20) + 5 + (index * 2)
    }));
  }, []);

  const maxAccess = Math.max(...accessTrend.map(d => d.count));

  const handleSimulateRequest = () => {
    const request = getRandomPermissionRequest();
    setCurrentRequest(request);
    setShowRequestModal(true);
  };

  const handleDecision = (decision: PermissionDecision) => {
    if (currentRequest) {
      handlePermissionDecision(
        currentRequest.appName,
        currentRequest.dataCategory,
        currentRequest.purpose,
        decision
      );
      
      const decisionText = 
        decision === 'always_allow' ? 'Always Allowed' :
        decision === 'allow_once' ? 'Allowed Once' :
        'Denied';
      
      toast.success(`Permission ${decisionText}`, {
        description: `${currentRequest.appName} - ${currentRequest.dataCategory}`
      });
    }
  };

  return (
    <div className="min-h-full bg-gradient-to-b from-primary/5 to-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground px-6 pt-8 pb-12 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold mb-1">HealthGuard</h1>
            <p className="text-sm opacity-90">Your Privacy, Your Control</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
            <Shield className="w-6 h-6" />
          </div>
        </div>

        {/* Privacy Score Card */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Privacy Score</span>
            <span className="text-2xl font-bold">{consentPercentage}%</span>
          </div>
          <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all"
              style={{ width: `${consentPercentage}%` }}
            />
          </div>
          <p className="text-xs mt-2 opacity-75">
            {grantedPermissions} of {totalPermissions} permissions granted
          </p>
        </Card>
      </div>

      {/* Main Content */}
      <div className="px-6 py-6 space-y-6">
        {/* Simulate Permission Request */}
        <Card className="p-4 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-primary" />
            </div>
          <div className="flex-1">
            <h3 className="font-semibold text-foreground">Cross-App Control</h3>
            <p className="text-xs text-muted-foreground">Manage {VERTICAL_APPS.length} connected apps</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button 
            onClick={handleSimulateRequest}
            variant="outline"
            size="sm"
          >
            Simulate Request
          </Button>
          <Link href="/apps" className="w-full">
            <Button 
              variant="default"
              size="sm"
              className="w-full"
            >
              Manage Apps
            </Button>
          </Link>
        </div>
        </Card>

        {/* Permission Usage Statistics */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Permission Statistics
          </h2>
          
          {/* Data Category Ranking */}
          <Card className="p-4 mb-4">
            <h3 className="text-sm font-semibold text-foreground mb-3">Most Authorized Categories</h3>
            <div className="space-y-3">
              {categoryStats.slice(0, 4).map((stat, index) => (
                <div key={stat.category}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-muted-foreground w-6">#{index + 1}</span>
                      <span className="text-sm font-medium text-foreground">{stat.category}</span>
                    </div>
                    <span className="text-sm font-semibold" style={{ color: stat.color }}>
                      {stat.percentage}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ 
                        width: `${stat.percentage}%`,
                        backgroundColor: stat.color
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* 7-Day Access Trend */}
          <Card className="p-4">
            <h3 className="text-sm font-semibold text-foreground mb-3">Weekly Data Access Trend</h3>
            <div className="flex items-end justify-between gap-2 h-32">
              {accessTrend.map((data) => (
                <div key={data.day} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex items-end justify-center" style={{ height: '100px' }}>
                    <div
                      className="w-full bg-primary rounded-t transition-all hover:opacity-80"
                      style={{ 
                        height: `${(data.count / maxAccess) * 100}%`,
                        minHeight: '8px'
                      }}
                      title={`${data.count} accesses`}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground font-medium">{data.day}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-border">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Total this week:</span>
                <span className="font-semibold text-foreground">
                  {accessTrend.reduce((sum, d) => sum + d.count, 0)} accesses
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-3">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <Link href="/privacy">
              <Card className="p-4 hover:bg-accent transition-colors cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-sm text-foreground mb-1">
                  Privacy Center
                </h3>
                <p className="text-xs text-muted-foreground">
                  Manage permissions
                </p>
              </Card>
            </Link>

            <Link href="/history">
              <Card className="p-4 hover:bg-accent transition-colors cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-sm text-foreground mb-1">
                  History
                </h3>
                <p className="text-xs text-muted-foreground">
                  View consent log
                </p>
              </Card>
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-foreground">Recent Data Access</h2>
            <Link href="/history">
              <Button variant="ghost" size="sm" className="text-primary">
                View All
              </Button>
            </Link>
          </div>
          <div className="space-y-2">
            {recentLogs.length > 0 ? (
              recentLogs.map((log) => (
                <Card key={log.id} className="p-3">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Eye className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {log.accessor}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {log.description}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {formatTimeAgo(log.timestamp)}
                      </p>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <Card className="p-4 text-center">
                <p className="text-sm text-muted-foreground">No recent activity</p>
              </Card>
            )}
          </div>
        </div>

        {/* Privacy Tips */}
        <Card className="p-4 bg-accent/50">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-sm text-foreground mb-1">
                Privacy Tip
              </h3>
              <p className="text-xs text-muted-foreground">
                Review your consent settings regularly to ensure they align with your privacy preferences.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Permission Request Modal */}
      <PermissionRequestModal
        request={currentRequest}
        open={showRequestModal}
        onDecision={handleDecision}
        onClose={() => setShowRequestModal(false)}
      />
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
