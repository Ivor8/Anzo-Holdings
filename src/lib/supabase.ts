import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://gxbubvggyeecvifsncof.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjU2MWM0ZjY5LTI1MjItNDgxNS05NWFhLTlhNWY4NjRkZWY2OCJ9.eyJwcm9qZWN0SWQiOiJneGJ1YnZnZ3llZWN2aWZzbmNvZiIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzc3NTU0NDY2LCJleHAiOjIwOTI5MTQ0NjYsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.YM2SgUNrvh2ABVgTgXZ0ZCGke511XJlfXPdrHCwd9vE';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };