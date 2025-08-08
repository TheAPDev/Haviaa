import { createClient } from '@supabase/supabase-js';
const supabaseUrl = 'https://rjnjcewlncmnjixbemoi.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJqbmpjZXdsbmNtbmppeGJlbW9pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ2Mzc5MzcsImV4cCI6MjA3MDIxMzkzN30.p0xawdeqQVDxVg3GXsGT-pJ3R5K5OrdS0UwMMsSw-pc';
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
