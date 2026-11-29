const { Client } = require('pg');

const client = new Client({
  host: 'db.maxiezukvfjmvdwqnzvo.supabase.co',
  port: 5432,
  user: 'postgres',
  password: 'Likhith@6361267643@',
  database: 'postgres',
  ssl: { rejectUnauthorized: false }
});

async function setup() {
  try {
    await client.connect();
    console.log('[Supabase Setup] Connected to Supabase PostgreSQL database.');

    // 1. Create enquiries table
    console.log('[Supabase Setup] Creating enquiries table...');
    await client.query(`
      CREATE TABLE IF NOT EXISTS public.enquiries (
        id BIGSERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        phone TEXT NOT NULL,
        email TEXT,
        vehicle_type TEXT,
        service_type TEXT,
        message TEXT,
        status TEXT DEFAULT 'new',
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);

    // 2. Enable RLS and add public insert policy
    await client.query(`
      ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
      
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM pg_policies WHERE tablename = 'enquiries' AND policyname = 'Allow public insert on enquiries'
        ) THEN
          CREATE POLICY "Allow public insert on enquiries" ON public.enquiries FOR INSERT WITH CHECK (true);
        END IF;

        IF NOT EXISTS (
          SELECT 1 FROM pg_policies WHERE tablename = 'enquiries' AND policyname = 'Allow public select on enquiries'
        ) THEN
          CREATE POLICY "Allow public select on enquiries" ON public.enquiries FOR SELECT USING (true);
        END IF;

        IF NOT EXISTS (
          SELECT 1 FROM pg_policies WHERE tablename = 'enquiries' AND policyname = 'Allow public update on enquiries'
        ) THEN
          CREATE POLICY "Allow public update on enquiries" ON public.enquiries FOR UPDATE USING (true);
        END IF;

        IF NOT EXISTS (
          SELECT 1 FROM pg_policies WHERE tablename = 'enquiries' AND policyname = 'Allow public delete on enquiries'
        ) THEN
          CREATE POLICY "Allow public delete on enquiries" ON public.enquiries FOR DELETE USING (true);
        END IF;
      END $$;

      DELETE FROM public.enquiries WHERE email = 'test@whdesigns.com';
    `);
    console.log('[Supabase Setup] Enquiries table created with Row Level Security policies!');

    // 3. Grant schema permissions to anon and authenticated
    await client.query(`
      GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
      GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
      GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
      ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;
      ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated, service_role;
    `);

    // 4. Reload PostgREST schema cache so the table is instantly accessible via API
    await client.query(`NOTIFY pgrst, 'reload schema';`);
    console.log('[Supabase Setup] PostgREST schema cache reloaded!');

    // 5. Verify tables
    const res = await client.query(`
      SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';
    `);
    console.log('[Supabase Setup] Tables currently in Supabase:', res.rows.map(r => r.table_name));

    await client.end();
    console.log('[Supabase Setup] Complete!');
  } catch (err) {
    console.error('[Supabase Setup Error]:', err);
    process.exit(1);
  }
}

setup();
