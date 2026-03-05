-- ================================================
-- 1. ENABLE EXTENSIONS
-- ================================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";


-- Appointments Table
CREATE TABLE IF NOT EXISTS appointments (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(255),
  date DATE NOT NULL,
  time VARCHAR(20) NOT NULL,
  service VARCHAR(255) NOT NULL,
  message TEXT,
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  ai_status VARCHAR(50) DEFAULT 'pending_call' CHECK (ai_status IN ('pending_call', 'calling', 'verified', 'failed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Services Table
CREATE TABLE IF NOT EXISTS services (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  price VARCHAR(100),
  duration VARCHAR(100),
  icon VARCHAR(100),
  features JSONB DEFAULT '[]'::jsonb,
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Testimonials Table
CREATE TABLE IF NOT EXISTS testimonials (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  location VARCHAR(255),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5) DEFAULT 5,
  text TEXT NOT NULL,
  service VARCHAR(255),
  image_url VARCHAR(500),
  is_featured BOOLEAN DEFAULT false,
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Contact Messages Table
CREATE TABLE IF NOT EXISTS contact_messages (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  subject VARCHAR(500),
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Admin Users Table (linked to Supabase Auth)
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255),
  role VARCHAR(50) DEFAULT 'admin' CHECK (role IN ('admin', 'super_admin')),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_login TIMESTAMP WITH TIME ZONE
);

-- Clinic Settings Table
CREATE TABLE IF NOT EXISTS clinic_settings (
  id BIGSERIAL PRIMARY KEY,
  key VARCHAR(100) UNIQUE NOT NULL,
  value TEXT,
  description TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ================================================
-- 3. CREATE INDEXES
-- ================================================

CREATE INDEX idx_appointments_date ON appointments(date);
CREATE INDEX idx_appointments_status ON appointments(status);
CREATE INDEX idx_appointments_created_at ON appointments(created_at DESC);
CREATE INDEX idx_services_active ON services(is_active);
CREATE INDEX idx_testimonials_published ON testimonials(is_published);
CREATE INDEX idx_contact_messages_read ON contact_messages(is_read);

-- ================================================
-- 4. CREATE UPDATED_AT TRIGGER FUNCTION
-- ================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to tables
CREATE TRIGGER update_appointments_updated_at
  BEFORE UPDATE ON appointments
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_services_updated_at
  BEFORE UPDATE ON services
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_clinic_settings_updated_at
  BEFORE UPDATE ON clinic_settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ================================================
-- 5. ROW LEVEL SECURITY (RLS) POLICIES
-- ================================================

-- Enable RLS on all tables
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE clinic_settings ENABLE ROW LEVEL SECURITY;

-- Appointments Policies
CREATE POLICY "Anyone can create appointments"
  ON appointments FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins can view all appointments"
  ON appointments FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
      AND admin_users.is_active = true
    )
  );

CREATE POLICY "Admins can update appointments"
  ON appointments FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
      AND admin_users.is_active = true
    )
  );

CREATE POLICY "Admins can delete appointments"
  ON appointments FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
      AND admin_users.is_active = true
    )
  );

-- Services Policies
CREATE POLICY "Anyone can view active services"
  ON services FOR SELECT
  USING (is_active = true);

CREATE POLICY "Admins can view all services"
  ON services FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage services"
  ON services FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
      AND admin_users.is_active = true
    )
  );

-- Testimonials Policies
CREATE POLICY "Anyone can view published testimonials"
  ON testimonials FOR SELECT
  USING (is_published = true);

CREATE POLICY "Admins can manage testimonials"
  ON testimonials FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
      AND admin_users.is_active = true
    )
  );

-- Contact Messages Policies
CREATE POLICY "Anyone can create contact messages"
  ON contact_messages FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins can view contact messages"
  ON contact_messages FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
      AND admin_users.is_active = true
    )
  );

CREATE POLICY "Admins can update contact messages"
  ON contact_messages FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
      AND admin_users.is_active = true
    )
  );

-- Admin Users Policies
CREATE POLICY "Admins can view admin users"
  ON admin_users FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
    )
  );

-- Clinic Settings Policies
CREATE POLICY "Anyone can view clinic settings"
  ON clinic_settings FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage clinic settings"
  ON clinic_settings FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
      AND admin_users.role = 'super_admin'
    )
  );

-- ================================================
-- 6. INSERT SAMPLE DATA
-- ================================================

-- Insert Services
INSERT INTO services (name, title, description, price, duration, icon, features, display_order) VALUES
  ('Root Canal Treatment', 'Root Canal Treatment', 'Painless root canal therapy using advanced rotary endodontics. Save your natural tooth from extraction with our gentle and effective treatment.', '₹3,000 - ₹8,000', '1-2 visits', 'Stethoscope', '["Single-sitting root canal available", "Digital X-rays for precise diagnosis", "Painless procedure with local anesthesia", "High success rate with advanced technology"]'::jsonb, 1),
  ('Dental Braces', 'Dental Braces', 'Get perfectly aligned teeth with our modern orthodontic solutions. We offer metal braces, ceramic braces, and invisible aligners.', '₹25,000 - ₹80,000', '12-24 months', 'Smile', '["Metal and ceramic braces available", "Invisible aligners (Clear Path)", "Regular monitoring and adjustments", "Treatment for all age groups"]'::jsonb, 2),
  ('Teeth Whitening', 'Teeth Whitening', 'Professional teeth whitening for a brighter, more confident smile. Our advanced whitening system provides instant results.', '₹8,000 - ₹15,000', '1 session', 'Sparkles', '["In-clinic laser whitening", "Take-home whitening kits", "Instant visible results", "Safe and long-lasting"]'::jsonb, 3),
  ('Dental Implants', 'Dental Implants', 'Permanent solution for missing teeth. Our titanium implants look, feel, and function like natural teeth.', '₹25,000 - ₹50,000', '3-6 months', 'Drill', '["German/Korean implant systems", "3D planning and placement", "Lifetime durability", "Single tooth to full mouth restoration"]'::jsonb, 4),
  ('Teeth Cleaning', 'Teeth Cleaning', 'Professional deep cleaning to remove plaque, tartar, and stains. Essential for maintaining healthy gums and preventing dental diseases.', '₹1,000 - ₹2,500', '30-45 minutes', 'HeartPulse', '["Ultrasonic scaling", "Polishing and fluoride treatment", "Gum disease prevention", "Fresh breath and clean feeling"]'::jsonb, 5),
  ('Preventive Care', 'Preventive Care', 'Regular check-ups and preventive care to keep your teeth healthy. Early detection can save you from major dental problems.', '₹500 - ₹2,000', '30 minutes', 'ShieldCheck', '["Comprehensive oral examination", "Digital X-rays and scans", "Cavity detection and filling", "Oral hygiene counseling"]'::jsonb, 6);

-- Insert Sample Testimonials
INSERT INTO testimonials (name, location, rating, text, service, is_featured) VALUES
  ('Priya Sharma', 'Koregaon Park, Pune', 5, 'Best dental clinic in Pune! Dr. Mehta is very professional and caring. Got my root canal done without any pain. The clinic is very clean and the staff is extremely friendly. Highly recommend!', 'Root Canal Treatment', true),
  ('Rajesh Kumar', 'Viman Nagar, Pune', 5, 'Excellent service and modern equipment. The staff is friendly and the clinic is very clean. Dr. Mehta explained everything clearly before starting my dental implant procedure. Very satisfied with the results!', 'Dental Implants', true),
  ('Sneha Patil', 'Kothrud, Pune', 5, 'Very happy with my teeth whitening results. The procedure was quick and painless. I can see a significant difference in just one session. Thank you Smile Dental Clinic!', 'Teeth Whitening', true),
  ('Amit Deshmukh', 'Hadapsar, Pune', 5, 'I was very nervous about getting braces, but Dr. Mehta made the whole process comfortable. The clinic has a great atmosphere and the results are amazing. My confidence has improved so much!', 'Dental Braces', false),
  ('Kavita Joshi', 'Aundh, Pune', 5, 'Professional and caring dental care. I have been coming here for 3 years for regular check-ups and cleaning. The team is wonderful and always takes time to answer all my questions.', 'Preventive Care', false),
  ('Sanjay Rao', 'Camp, Pune', 5, 'Exceptional emergency care! I had severe tooth pain at night and they attended to me immediately. The treatment was effective and I felt relief instantly. Thank you for the 24/7 service!', 'Emergency Care', false);

-- Insert Clinic Settings
INSERT INTO clinic_settings (key, value, description) VALUES
  ('clinic_name', 'Smile Dental Clinic', 'Name of the dental clinic'),
  ('clinic_phone', '+91 98765 43210', 'Primary contact number'),
  ('clinic_email', 'info@smiledentalclinic.com', 'Primary email address'),
  ('clinic_address', '123 MG Road, Koregaon Park, Pune - 411001, Maharashtra, India', 'Physical address'),
  ('working_hours_weekday', '9:00 AM - 8:00 PM', 'Monday to Friday hours'),
  ('working_hours_saturday', '9:00 AM - 6:00 PM', 'Saturday hours'),
  ('whatsapp_number', '919876543210', 'WhatsApp contact number'),
  ('emergency_number', '+91 87654 32109', 'Emergency contact number'),
  ('google_maps_url', 'https://maps.google.com/?q=Koregaon+Park+Pune', 'Google Maps location URL'),
  ('facebook_url', '', 'Facebook page URL'),
  ('instagram_url', '', 'Instagram profile URL');

-- ================================================
-- 7. CREATE FUNCTIONS FOR BUSINESS LOGIC
-- ================================================

-- Function to get appointment statistics
CREATE OR REPLACE FUNCTION get_appointment_stats()
RETURNS TABLE (
  total_appointments BIGINT,
  pending_appointments BIGINT,
  confirmed_appointments BIGINT,
  completed_appointments BIGINT,
  cancelled_appointments BIGINT,
  today_appointments BIGINT
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    COUNT(*)::BIGINT as total_appointments,
    COUNT(*) FILTER (WHERE status = 'pending')::BIGINT as pending_appointments,
    COUNT(*) FILTER (WHERE status = 'confirmed')::BIGINT as confirmed_appointments,
    COUNT(*) FILTER (WHERE status = 'completed')::BIGINT as completed_appointments,
    COUNT(*) FILTER (WHERE status = 'cancelled')::BIGINT as cancelled_appointments,
    COUNT(*) FILTER (WHERE date = CURRENT_DATE)::BIGINT as today_appointments
  FROM appointments;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get upcoming appointments
CREATE OR REPLACE FUNCTION get_upcoming_appointments(days_ahead INTEGER DEFAULT 7)
RETURNS TABLE (
  id BIGINT,
  name VARCHAR,
  phone VARCHAR,
  email VARCHAR,
  date DATE,
  time VARCHAR,
  service VARCHAR,
  status VARCHAR
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    a.id,
    a.name,
    a.phone,
    a.email,
    a.date,
    a.time,
    a.service,
    a.status
  FROM appointments a
  WHERE a.date BETWEEN CURRENT_DATE AND CURRENT_DATE + days_ahead
    AND a.status IN ('pending', 'confirmed')
  ORDER BY a.date, a.time;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ================================================
-- 8. CREATE VIEWS
-- ================================================

-- View for active services
CREATE OR REPLACE VIEW active_services AS
SELECT 
  id,
  title,
  description,
  price,
  duration,
  icon,
  features,
  display_order
FROM services
WHERE is_active = true
ORDER BY display_order;

-- View for featured testimonials
CREATE OR REPLACE VIEW featured_testimonials AS
SELECT 
  id,
  name,
  location,
  rating,
  text,
  service,
  image_url
FROM testimonials
WHERE is_featured = true AND is_published = true
ORDER BY created_at DESC;

-- ================================================
-- SETUP COMPLETE!
-- ================================================
-- Next Steps:
-- 1. Create an admin user in Supabase Auth
-- 2. Add that user's ID to admin_users table
-- 3. Configure email templates in Supabase
-- 4. Set up Edge Functions for notifications
-- 5. Update environment variables in your app
-- ================================================
