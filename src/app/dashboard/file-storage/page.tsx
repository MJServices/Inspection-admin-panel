import { createClient } from '@/utils/supabase/server';
import FileStorageClient from './file-storage-client';

export default async function FileStoragePage() {
  const supabase = await createClient();

  // Get current user
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return <div>Please log in</div>;
  }

  // Fetch storage stats
  const { data: storageStats, error: statsError } = await supabase
    .from('storage_stats')
    .select('*')
    .eq('user_id', user.id);

  if (statsError) {
    console.error('Error fetching storage stats:', statsError);
  }

  // Fetch all files for maintenance calculations
  const { data: files, error: filesError } = await supabase
    .from('files')
    .select('id, filename, file_type, file_size, is_temporary, is_draft')
    .eq('user_id', user.id);

  if (filesError) {
    console.error('Error fetching files:', filesError);
  }

  // Calculate total storage
  const totalStorage = files?.reduce((sum, file) => sum + file.file_size, 0) || 0;

  return (
    <FileStorageClient
      initialStorageStats={storageStats || []}
      initialFiles={files || []}
      initialTotalStorage={totalStorage}
    />
  );
}