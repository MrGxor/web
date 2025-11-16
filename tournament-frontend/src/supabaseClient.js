import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://hxlbkpskfyjdijuwkwdn.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh4bGJrcHNrZnlqZGlqdXdrd2RuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMxNzczNjQsImV4cCI6MjA3ODc1MzM2NH0.f8SoZt48oNFV5flubhld6Ku3sPNhYWWozGccsoiuAsw";

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
