import { createClient } from '@/utils/supabase/server';
import PropertiesClient from './properties-client';

export default async function PropertiesPage() {
    const supabase = await createClient();

    // Fetch properties
    const { data: properties, error: propertiesError } = await supabase
        .from('properties')
        .select('*')
        .order('created_at', { ascending: false });

    if (propertiesError) {
        console.error('Error fetching properties:', propertiesError);
    }

    // Fetch inspections with property names
    const { data: inspections, error: inspectionsError } = await supabase
        .from('inspections')
        .select(`
            *,
            property:properties(name, street_address, city, state)
        `)
        .order('created_at', { ascending: false });

    if (inspectionsError) {
        console.error('Error fetching inspections:', inspectionsError);
    }

    return <PropertiesClient
        initialProperties={properties || []}
        initialInspections={inspections || []}
    />;
}
