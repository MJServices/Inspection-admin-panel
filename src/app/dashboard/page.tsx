
import { createClient } from '@/utils/supabase/server'
import DashboardClient from './dashboard-client'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
    const supabase = await createClient()

    const [
        { count: activeUsers },
        { count: registeredCompanies },
        { count: activeInspections },
        { count: totalSubscriptions }
    ] = await Promise.all([
        supabase.from('users').select('*', { count: 'exact', head: true }).eq('is_active', true),
        supabase.from('clients').select('*', { count: 'exact', head: true }),
        supabase.from('inspections').select('*', { count: 'exact', head: true }).in('status', ['scheduled', 'in_progress']),
        supabase.from('clients').select('*', { count: 'exact', head: true }).eq('status', 'active')
    ])

    return (
        <DashboardClient
            stats={{
                activeUsers: activeUsers || 0,
                registeredCompanies: registeredCompanies || 0,
                totalSubscriptions: totalSubscriptions || 0,
                activeInspections: activeInspections || 0
            }}
        />
    )
}
