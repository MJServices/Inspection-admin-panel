import { createClient } from '@/utils/supabase/server';
import SettingsClient from './settings-client';

export default async function SettingsPage() {
  const supabase = await createClient();

  // Get current user
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return <div>Please log in</div>;
  }

  // Fetch user settings
  const { data: settings, error } = await supabase
    .from('user_settings')
    .select('*')
    .eq('user_id', user.id)
    .single();

  if (error && error.code !== 'PGRST116') {
    console.error('Error fetching settings:', error);
  }

  // If no settings exist, create default ones
  if (!settings) {
    const { data: newSettings } = await supabase
      .from('user_settings')
      .insert([{
        user_id: user.id,
        primary_language: 'en-us',
        timezone: 'gmt+1',
        currency: 'usd',
        maintenance_mode_enabled: true,
        maintenance_message: 'The system is currently undergoing scheduled maintenance for the AI Module. Please check back at 2:00 PM GMT.'
      }])
      .select()
      .single();

    return <SettingsClient initialSettings={newSettings} />;
  }

  return <SettingsClient initialSettings={settings} />;
}