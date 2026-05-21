import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://iombubuqhpzuenhuibon.supabase.co'

const supabaseKey = 'sb_publishable_ecQiTTDhiyP82sf_0t7REg_PuAgeb_5'

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)