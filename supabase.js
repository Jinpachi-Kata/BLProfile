const SUPABASE_URL = "https://bwhkdpqxrewstcjvpvnf.supabase.co";
const SUPABASE_KEY = "sb_publishable_5gr7V3MIqlY4OtBaQdwdAg_olyU5zdh";

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Converte nickname ("isagi") em email fantasma ("isagi@blprofile.local")
function nickToEmail(nick) {
  const clean = nick.trim().toLowerCase().replace(/[^a-z0-9._-]/g, "");
  return `${clean}@blprofile.local`;
}
