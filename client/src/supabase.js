import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://maxiezukvfjmvdwqnzvo.supabase.co';
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_8m0J8cnz3e1VEFK9STJLmg_RTkMp9xm';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
