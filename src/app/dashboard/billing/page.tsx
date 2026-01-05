import { createClient } from '@/utils/supabase/server';
import BillingClient from './billing-client';

export default async function BillingPage() {
  const supabase = await createClient();

  // Get current user
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return <div>Please log in</div>;
  }

  // Fetch all subscription plans
  const { data: plans, error: plansError } = await supabase
    .from('subscription_plans')
    .select('*')
    .eq('is_active', true)
    .order('sort_order');

  if (plansError) {
    console.error('Error fetching plans:', plansError);
  }

  // Fetch user's active subscription with plan details
  const { data: subscriptions, error: subscriptionError } = await supabase
    .from('subscriptions')
    .select(`
      *,
      plan:subscription_plans(*)
    `)
    .eq('user_id', user.id)
    .eq('status', 'active')
    .order('created_at', { ascending: false })
    .limit(1);

  if (subscriptionError) {
    console.error('Error fetching subscription:', subscriptionError);
  }

  const activeSubscription = subscriptions && subscriptions.length > 0 ? subscriptions[0] : null;

  // Fetch user's invoices
  const { data: invoices, error: invoicesError } = await supabase
    .from('invoices')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(10);

  if (invoicesError) {
    console.error('Error fetching invoices:', invoicesError);
  }

  // Calculate billing stats (for admin view - showing all subscriptions)
  const { data: allSubscriptions } = await supabase
    .from('subscriptions')
    .select('*, plan:subscription_plans(price_monthly)')
    .eq('status', 'active');

  const { data: pendingInvoicesData } = await supabase
    .from('invoices')
    .select('amount')
    .eq('status', 'pending');

  // Calculate MRR (Monthly Recurring Revenue)
  const mrr = allSubscriptions?.reduce((sum, sub: any) => {
    const monthlyPrice = sub.plan?.price_monthly || 0;
    return sum + monthlyPrice;
  }, 0) || 0;

  const activeSubscriptionsCount = allSubscriptions?.length || 0;

  const pendingInvoicesTotal = pendingInvoicesData?.reduce((sum, inv) => sum + Number(inv.amount), 0) || 0;

  const stats = {
    mrr,
    activeSubscriptions: activeSubscriptionsCount,
    pendingInvoices: pendingInvoicesTotal,
  };

  return (
    <BillingClient
      initialPlans={plans || []}
      initialSubscription={activeSubscription}
      initialInvoices={invoices || []}
      initialStats={stats}
    />
  );
}