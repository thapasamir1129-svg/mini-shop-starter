import { createClient } from '@supabase/supabase-js'

// These two values are public. The secret key must never be used here.
const url = import.meta.env.VITE_SUPABASE_URL
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

/** Empty when .env.local is not filled in, so the shop can show a message instead of a blank page. */
export const supabase = url && publishableKey ? createClient(url, publishableKey) : null
