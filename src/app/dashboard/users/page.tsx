import { createClient } from '@/utils/supabase/server';
import UsersClient from './users-client';

export default async function UsersPage() {
    const supabase = await createClient();

    const { data: users, error } = await supabase
        .from('users')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching users:', error);
        return <div className="p-8 text-red-500">Error loading users.</div>;
    }

    return <UsersClient initialUsers={users || []} />;
}
