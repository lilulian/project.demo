/*
  # Initial Intranet CRM Schema

  1. New Tables
    - `announcements` - Company announcements and updates
      - id (uuid, primary key)
      - title (text)
      - content (text)
      - category (text) - 'engineering', 'sales', 'company', 'hr'
      - priority (text) - 'normal', 'high', 'urgent'
      - author_name (text)
      - author_role (text)
      - created_at (timestamp)
      - updated_at (timestamp)
    
    - `crm_deals` - Sales pipeline deals
      - id (uuid, primary key)
      - company_name (text)
      - deal_value (numeric)
      - stage (text) - 'lead', 'contacted', 'proposal', 'closed_won'
      - contact_name (text)
      - contact_email (text)
      - ai_sentiment (text) - AI-generated sentiment summary
      - sentiment_type (text) - 'positive', 'neutral', 'negative'
      - last_activity (timestamp)
      - expected_close_date (date)
      - created_at (timestamp)
      - updated_at (timestamp)
    
    - `activity_feed` - Cross-system activity log
      - id (uuid, primary key)
      - activity_type (text) - 'deal_update', 'announcement', 'new_lead', 'proposal_sent'
      - title (text)
      - description (text)
      - source (text) - 'crm', 'intranet', 'wiki'
      - user_name (text)
      - metadata (jsonb)
      - created_at (timestamp)

  2. Security
    - Enable RLS on all tables
    - Create policies for authenticated users to perform all operations
*/

-- Announcements table
CREATE TABLE IF NOT EXISTS announcements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  category text NOT NULL DEFAULT 'company',
  priority text NOT NULL DEFAULT 'normal',
  author_name text NOT NULL,
  author_role text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- CRM Deals table
CREATE TABLE IF NOT EXISTS crm_deals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name text NOT NULL,
  deal_value numeric NOT NULL DEFAULT 0,
  stage text NOT NULL DEFAULT 'lead',
  contact_name text NOT NULL,
  contact_email text NOT NULL,
  ai_sentiment text NOT NULL,
  sentiment_type text NOT NULL DEFAULT 'neutral',
  last_activity timestamptz DEFAULT now(),
  expected_close_date date,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Activity Feed table
CREATE TABLE IF NOT EXISTS activity_feed (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  activity_type text NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  source text NOT NULL,
  user_name text NOT NULL,
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE crm_deals ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_feed ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for authenticated access
CREATE POLICY "Authenticated users can view announcements"
  ON announcements FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can create announcements"
  ON announcements FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update announcements"
  ON announcements FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete announcements"
  ON announcements FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view crm_deals"
  ON crm_deals FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can create crm_deals"
  ON crm_deals FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update crm_deals"
  ON crm_deals FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete crm_deals"
  ON crm_deals FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view activity_feed"
  ON activity_feed FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can create activity_feed"
  ON activity_feed FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_announcements_created_at ON announcements(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_crm_deals_stage ON crm_deals(stage);
CREATE INDEX IF NOT EXISTS idx_activity_feed_created_at ON activity_feed(created_at DESC);