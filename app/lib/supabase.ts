import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://sednjohvodladlhjbjna.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNlZG5qb2h2b2RsYWRsaGpiam5hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQxNzYzNTgsImV4cCI6MjA3OTc1MjM1OH0.Ow5uMAQhAd3eufx4USUlsyz2hh4JZLCVoyyR78rkZ0k';

export const supabase = createClient (SUPABASE_URL, SUPABASE_KEY);