import { createClient } from '@supabase/supabase-js'

// The publishable key is safe to ship in the browser; a .env file overrides these defaults.
const url = import.meta.env.VITE_SUPABASE_URL || 'https://avxkugkagzbichdwtxxv.supabase.co'
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_pwStKQwThHP9cxvRRR547w_2qnrFl7I'

export const supabase = createClient(url, key, { auth: { persistSession: false } })
