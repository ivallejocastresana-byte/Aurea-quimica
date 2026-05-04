import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://uhuefxqadoqziyfosfza.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVodWVmeHFhZG9xeml5Zm9zZnphIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc4NTkxMjUsImV4cCI6MjA5MzQzNTEyNX0.9rPJPu8ONgtrAouuspi3FRxLlVgJnlkkX8OLI9oSG0I'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
