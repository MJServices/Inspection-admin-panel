import { createClient } from '@/utils/supabase/server';
import ARMeasurementClient from './ar-measurement-client';

export default async function ARMeasurementPage() {
  const supabase = await createClient();

  // Get current user
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return <div>Please log in</div>;
  }

  // Fetch AR measurements with property details
  const { data: measurements, error: measurementsError } = await supabase
    .from('ar_measurements')
    .select(`
      *,
      property:properties(name, street_address)
    `)
    .eq('measured_by', user.id)
    .order('measured_at', { ascending: false });

  if (measurementsError) {
    console.error('Error fetching measurements:', measurementsError);
  }

  // Fetch properties for the dropdown
  const { data: properties, error: propertiesError } = await supabase
    .from('properties')
    .select('id, name')
    .eq('owner_id', user.id)
    .order('name');

  if (propertiesError) {
    console.error('Error fetching properties:', propertiesError);
  }

  return (
    <ARMeasurementClient
      initialMeasurements={measurements || []}
      initialProperties={properties || []}
    />
  );
}