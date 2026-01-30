
import { createClient } from "@supabase/supabase-js";

// GTL Records Official Supabase Configuration
// Project ID: fkdrsudcdosvwsosfemb
const SUPABASE_URL = "https://fkdrsudcdosvwsosfemb.supabase.co";

// Using the provided Anon Key
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZrZHJzdWRjZG9zdndzb3NmZW1iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk3NTQwMDAsImV4cCI6MjA4NTMzMDAwMH0.G_A7Vw0tLKHAgJgjiISWWRCuozQIy_LZFIwS9gQIg7U";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
