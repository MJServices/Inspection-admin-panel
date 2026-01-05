import { createClient } from '@/utils/supabase/server';
import MoldDetectionClient from './mold-detection-client';

export default async function MoldDetectionPage() {
  const supabase = await createClient();

  // Get current user
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return <div>Please log in</div>;
  }

  // Fetch mold detections with property details
  const { data: detections, error: detectionsError } = await supabase
    .from('mold_detections')
    .select(`
      *,
      property:properties(name)
    `)
    .eq('detected_by', user.id)
    .order('detected_at', { ascending: false });

  if (detectionsError) {
    console.error('Error fetching detections:', detectionsError);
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
    <MoldDetectionClient
      initialDetections={detections || []}
      initialProperties={properties || []}
    />
  );
}