import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://scemivmaleextlvmcywu.supabase.co';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNjZW1pdm1hbGVleHRsdm1jeXd1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEwNjYwNDYsImV4cCI6MjA3NjY0MjA0Nn0.yNAPil2zvFFeGPE4U5GVkNAIm9R5wa3rdj9VCG5bbEI';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});