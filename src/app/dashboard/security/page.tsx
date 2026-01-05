import { createClient } from '@/utils/supabase/server';
import SecurityClient from './security-client';

export default async function SecurityPage() {
  const supabase = await createClient();

  // Get current user
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return <div>Please log in</div>;
  }

  // Fetch audit logs (recent logins)
  const { data: auditLogs, error: logsError } = await supabase
    .from('audit_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(10);

  if (logsError) {
    console.error('Error fetching audit logs:', logsError);
  }

  // Fetch data retention policies
  const { data: retentionPolicies, error: policiesError } = await supabase
    .from('data_retention_policies')
    .select('*')
    .eq('is_active', true)
    .order('data_type');

  if (policiesError) {
    console.error('Error fetching retention policies:', policiesError);
  }

  // Fetch threat alerts
  const { data: threatAlerts, error: threatsError } = await supabase
    .from('threat_alerts')
    .select('*')
    .eq('is_resolved', false)
    .order('created_at', { ascending: false })
    .limit(10);

  if (threatsError) {
    console.error('Error fetching threat alerts:', threatsError);
  }

  return (
    <SecurityClient
      initialAuditLogs={auditLogs || []}
      initialRetentionPolicies={retentionPolicies || []}
      initialThreatAlerts={threatAlerts || []}
    />
  );
}