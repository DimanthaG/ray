# Database Connection Test

## Issue: Registration form submits but gets 500 errors

Since the table exists, the most likely issue is Row Level Security (RLS) blocking inserts.

## Fix

Do not disable RLS: the anon key is public, so that would let anyone read every registrant's personal data. Insert without `.select()`, and make sure the insert policy below exists. See "RLS (Row Level Security) Issues" in `DEBUG_REGISTRATION.md` for the cause.

If RLS was disabled earlier, turn it back on:

```sql
ALTER TABLE exhibition_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE trade_expo_registrations ENABLE ROW LEVEL SECURITY;
```

## Test the Registration Form

1. Go to http://localhost:3001/register
2. Fill out all required fields:
   - First Name, Last Name
   - Company 
   - Nationality
   - Country, Address
   - Country Code, Phone Number
   - Business Type

3. Submit and see if it works

## Required Policies

RLS should be on, with these policies:

```sql
-- Enable RLS
ALTER TABLE exhibition_registrations ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows anyone to insert
CREATE POLICY "Allow public insert" ON exhibition_registrations
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

-- Create a policy for reading (for admins)
CREATE POLICY "Allow authenticated read" ON exhibition_registrations
  FOR SELECT TO authenticated
  USING (true);
```

## If It Still Doesn't Work

Check the browser dev tools console (F12) for the exact error message.

## Alternative Test - Manual Insert

Try inserting a test record directly in Supabase SQL Editor:

```sql
INSERT INTO exhibition_registrations (
  first_name, 
  last_name, 
  company, 
  nationality, 
  country, 
  address, 
  country_code, 
  phone_number, 
  business_type, 
  entry_code, 
  status
) VALUES (
  'Test', 
  'User', 
  'Test Company', 
  'Canada', 
  'Canada', 
  '123 Test St', 
  '+1', 
  '1234567890', 
  'Other', 
  'GEM123TEST', 
  'registered'
);
```

If this fails, there's a schema issue. If it works, there's an API issue.
