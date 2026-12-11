/**
 * Projet Supabase « goblaire-backoffice ».
 * L'URL et la clé publiable sont publiques par conception (la sécurité repose sur les règles RLS) :
 * elles servent de valeurs par défaut et peuvent être remplacées par des variables d'environnement.
 */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://lxarjhbydibmwzdslbbo.supabase.co";
export const SUPABASE_PUBLISHABLE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_viFeffR8F8GGcPK8EuTFmQ_R17zeV7t";
