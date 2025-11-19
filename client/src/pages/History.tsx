import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Clock, Eye, CheckCircle2, XCircle, Edit3 } from 'lucide-react';
import { useConsent } from '@/contexts/ConsentContext';
import { DATA_CATEGORIES, PURPOSES } from '@/data/consentData';

export default function History() {
  const { consentHistory, dataAccessLogs } = useConsent();
  const [activeTab, setActiveTab] = useState('consent');

  return (
    <div className="min-h-full bg-gradient-to-b from-primary/5 to-background pb-6">
      {/* Header */}
      <div className="bg-primary text-primary-foreground px-6 pt-8 pb-8 rounded-b-3xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">History</h1>
            <p className="text-sm opacity-90">Track your consent and data access</p>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-4">
        <Card className="shadow-lg">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="consent">Consent Changes</TabsTrigger>
              <TabsTrigger value="access">Data Access</TabsTrigger>
            </TabsList>

            <TabsContent value="consent" className="p-4 space-y-3">
              {consentHistory.length > 0 ? (
                consentHistory.map((entry) => (
                  <div key={entry.id} className="flex items-start gap-3 pb-3 border-b last:border-0">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      entry.action === 'granted' ? 'bg-[oklch(var(--safe-green)/0.2)]' :
                      entry.action === 'revoked' ? 'bg-[oklch(var(--alert-red)/0.2)]' :
                      'bg-[oklch(var(--warning-yellow)/0.2)]'
                    }`}>
                      {entry.action === 'granted' ? (
                        <CheckCircle2 className="w-4 h-4 text-[oklch(var(--safe-green))]" />
                      ) : entry.action === 'revoked' ? (
                        <XCircle className="w-4 h-4 text-[oklch(var(--alert-red))]" />
                      ) : (
                        <Edit3 className="w-4 h-4 text-[oklch(var(--warning-yellow))]" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">
                        {entry.description}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-muted-foreground">
                          {formatDate(entry.timestamp)}
                        </span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">
                          {formatTime(entry.timestamp)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                  <p className="text-sm text-muted-foreground">No consent changes yet</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="access" className="p-4 space-y-3">
              {dataAccessLogs.length > 0 ? (
                dataAccessLogs.map((log) => {
                  const category = DATA_CATEGORIES.find(c => c.category === log.dataCategory);
                  const purpose = PURPOSES.find(p => p.id === log.purpose);
                  
                  return (
                    <div key={log.id} className="flex items-start gap-3 pb-3 border-b last:border-0">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Eye className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">
                          {log.accessor}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {log.description}
                        </p>
                        <div className="flex items-center gap-2 mt-2 flex-wrap">
                          <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                            {category?.name}
                          </span>
                          <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded">
                            {purpose?.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs text-muted-foreground">
                            {formatDate(log.timestamp)}
                          </span>
                          <span className="text-xs text-muted-foreground">•</span>
                          <span className="text-xs text-muted-foreground">
                            {formatTime(log.timestamp)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-8">
                  <Eye className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                  <p className="text-sm text-muted-foreground">No data access logs yet</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </Card>

        {/* Info Card */}
        <Card className="mt-6 p-4 bg-accent/50">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Eye className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-sm text-foreground mb-1">
                Complete Transparency
              </h3>
              <p className="text-xs text-muted-foreground">
                Every data access and consent change is logged here. You have full visibility into how your data is being used.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(date);
}

function formatTime(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  }).format(date);
}
