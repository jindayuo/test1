import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

console.log('Testing Supabase connection...');
console.log('URL:', supabaseUrl ? '✓ Set' : '✗ Missing');
console.log('Key:', supabaseKey ? '✓ Set' : '✗ Missing');

if (!supabaseUrl || !supabaseKey) {
  console.error('\n❌ Please check your .env file');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
  try {
    const { data, error } = await supabase.from('pets').select('count').limit(1);
    
    if (error) {
      console.error('\n❌ Connection failed:', error.message);
      process.exit(1);
    }
    
    console.log('\n✅ Successfully connected to Supabase!');
    console.log('✅ Database tables are accessible');
    
    const { data: pets, error: petsError } = await supabase.from('pets').select('*').limit(1);
    
    if (petsError) {
      console.log('⚠️  No pets found. Did you run seed.sql?');
    } else {
      console.log(`✅ Found ${pets.length} pet(s) in database`);
    }
    
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  }
}

testConnection();
