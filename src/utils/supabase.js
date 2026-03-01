import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

// Replace these with your Supabase Project URL and Anon Key
const supabaseUrl = 'https://cbwmlgqjnqueuhwswiaq.supabase.co'.trim();
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNid21sZ3FqbnF1ZXVod3N3aWFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIzNDA3NjIsImV4cCI6MjA4NzkxNjc2Mn0.4c9j-fyQ4kPpbaOkeqoCa3BDOBKQIblZehu6sn7AE10'.trim();

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
    },
});
