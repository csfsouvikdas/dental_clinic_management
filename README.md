<<<<<<< HEAD
# dental_clinic_management
=======
# 🦷 Smile Dental Clinic Website

A modern, high-converting, responsive dental clinic website built with React, TypeScript, and Tailwind CSS. Designed for Smile Dental Clinic in Pune, India.

## 🌟 Features

### Frontend Features
- ✅ **Modern UI/UX** - Clean medical design with white + blue theme
- ✅ **Fully Responsive** - Mobile-first design that works on all devices
- ✅ **Multi-page Application** - Home, About, Services, Appointments, Testimonials, Contact
- ✅ **Hero Section** with strong Call-to-Action buttons
- ✅ **Service Cards** with icons and detailed descriptions
- ✅ **Before/After Gallery** - Showcase dental transformations
- ✅ **Testimonials Slider** - Patient reviews with react-slick
- ✅ **WhatsApp Integration** - Floating WhatsApp chat widget
- ✅ **Sticky Call Button** - Mobile-friendly quick call access
- ✅ **Google Maps Integration** - Interactive location map
- ✅ **SEO Optimized** - Meta tags and structured content

### Backend Features (Ready for Supabase)
- ✅ **Appointment Booking System** - Online form with validation
- ✅ **Admin Dashboard** - Manage appointments and view analytics
- ✅ **Patient Management** - Track appointment status
- ✅ **Real-time Updates** - Ready for Supabase Realtime
- ✅ **Email Notifications** - Ready for Supabase Functions
- ✅ **Secure Authentication** - Admin login system

## 🗄️ Database Structure (Supabase)

### Tables

#### 1. `appointments`
```sql
CREATE TABLE appointments (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(255),
  date DATE NOT NULL,
  time VARCHAR(20) NOT NULL,
  service VARCHAR(255) NOT NULL,
  message TEXT,
  status VARCHAR(50) DEFAULT 'pending', -- pending, confirmed, completed, cancelled
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### 2. `services`
```sql
CREATE TABLE services (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  price VARCHAR(100),
  duration VARCHAR(100),
  icon VARCHAR(100),
  features JSONB,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### 3. `testimonials`
```sql
CREATE TABLE testimonials (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  location VARCHAR(255),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  text TEXT NOT NULL,
  service VARCHAR(255),
  image_url VARCHAR(500),
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### 4. `admin_users`
```sql
CREATE TABLE admin_users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  role VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### 5. `contact_messages`
```sql
CREATE TABLE contact_messages (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  subject VARCHAR(500),
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Row Level Security (RLS) Policies

```sql
-- Enable RLS
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Appointments: Anyone can insert, only admins can view/update
CREATE POLICY "Anyone can book appointments" ON appointments
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can view all appointments" ON appointments
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Admins can update appointments" ON appointments
  FOR UPDATE USING (auth.role() = 'authenticated');

-- Services: Public read, admin write
CREATE POLICY "Anyone can view services" ON services
  FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage services" ON services
  FOR ALL USING (auth.role() = 'authenticated');

-- Testimonials: Public read, admin write
CREATE POLICY "Anyone can view testimonials" ON testimonials
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage testimonials" ON testimonials
  FOR ALL USING (auth.role() = 'authenticated');
```

## 🚀 Tech Stack

### Frontend
- **React 18.3.1** - UI library
- **TypeScript** - Type safety
- **React Router 7** - Client-side routing
- **Tailwind CSS 4** - Styling
- **Lucide React** - Icons
- **React Slick** - Testimonials carousel
- **Sonner** - Toast notifications
- **Vite** - Build tool

### Backend (Ready for Integration)
- **Supabase** - Backend-as-a-Service
  - PostgreSQL database
  - Authentication
  - Real-time subscriptions
  - Storage for images
  - Edge Functions for emails

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ and npm/pnpm

### Installation Steps

1. **Clone the repository**
```import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

2. **Install dependencies**
```bash
npm install
# or
pnpm install
```

3. **Run development server**
```bash
npm run dev
```

4. **Build for production**
```bash
npm run build
```

## 🔌 Supabase Integration Guide

### Step 1: Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Note your project URL and anon key

### Step 2: Set up Database
1. Run the SQL scripts from the "Database Structure" section above
2. Enable Row Level Security policies

### Step 3: Install Supabase Client
```bash
npm install @supabase/supabase-js
```

### Step 4: Create Supabase Config
Create `/src/lib/supabase.ts`:
```typescript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

### Step 5: Environment Variables
Create `.env.local`:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

### Step 6: Update Components

**Appointment Booking** (`/src/app/pages/BookAppointmentPage.tsx`):
```typescript
import { supabase } from '../lib/supabase';

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  const { data, error } = await supabase
    .from('appointments')
    .insert([formData]);
    
  if (error) {
    toast.error('Error booking appointment');
  } else {
    toast.success('Appointment booked!');
  }
};
```

**Admin Dashboard** (`/src/app/pages/AdminDashboard.tsx`):
```typescript
import { supabase } from '../lib/supabase';

// Fetch appointments
const loadAppointments = async () => {
  const { data, error } = await supabase
    .from('appointments')
    .select('*')
    .order('created_at', { ascending: false });
    
  if (data) setAppointments(data);
};

// Real-time subscription
useEffect(() => {
  const subscription = supabase
    .channel('appointments')
    .on('postgres_changes', 
      { event: '*', schema: 'public', table: 'appointments' },
      (payload) => {
        loadAppointments();
      }
    )
    .subscribe();
    
  return () => {
    subscription.unsubscribe();
  };
}, []);
```

### Step 7: Email Notifications
Create Supabase Edge Function for email notifications:

```typescript
// supabase/functions/send-appointment-email/index.ts
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

serve(async (req) => {
  const { appointment } = await req.json()
  
  // Send email using Resend, SendGrid, or similar
  // Email to clinic
  // Email to patient
  
  return new Response(JSON.stringify({ success: true }))
})
```

## 📱 Features Implementation

### WhatsApp Integration
Update phone number in `/src/app/components/WhatsAppWidget.tsx`:
```typescript
const phoneNumber = "919876543210"; // Your WhatsApp number
```

### Google Maps
Update location in `/src/app/pages/ContactPage.tsx`:
```html
<iframe src="YOUR_GOOGLE_MAPS_EMBED_URL" ... />
```

## 🎨 Customization

### Colors
Update theme colors in `/src/styles/theme.css`:
```css
:root {
  --color-primary: #2563eb; /* Blue */
  --color-secondary: #1e40af;
}
```

### Content
- **Clinic Info**: Update in `/src/app/components/Layout.tsx`
- **Services**: Update in `/src/app/pages/ServicesPage.tsx`
- **Testimonials**: Update in `/src/app/pages/TestimonialsPage.tsx`
- **About Doctor**: Update in `/src/app/pages/AboutPage.tsx`

## 🔐 Security Considerations

⚠️ **Important for Production:**
- Use environment variables for all sensitive data
- Implement proper authentication with Supabase Auth
- Enable RLS policies on all tables
- Sanitize user inputs
- Comply with healthcare data regulations (HIPAA/similar)
- Use HTTPS only
- Implement rate limiting on forms

## 📈 SEO Features

- **Meta Tags**: Title, description, keywords
- **Schema Markup**: Medical business schema (ready to add)
- **Local SEO**: Optimized for "Dentist in Pune"
- **Semantic HTML**: Proper heading hierarchy
- **Alt Tags**: All images have descriptive alt text
- **Performance**: Fast loading with optimized assets

## 🎯 Target Keywords
- Dentist in Pune
- Best Dental Clinic Pune
- Root Canal Treatment Pune
- Dental Implants Pune
- Teeth Whitening Pune
- Koregaon Park Dentist

## 📊 Admin Dashboard Access
- **URL**: `/admin`
- **Demo Password**: `admin123`
- **Features**:
  - View all appointments
  - Update appointment status
  - Delete appointments
  - View analytics
  - Manage services (coming soon)

## 🌐 Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

### Environment Variables on Hosting
Don't forget to add:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## 📞 Support & Contact

For customization, Supabase integration, or support:
- **Website**: [smiledentalclinic.com](https://smiledentalclinic.com)
- **Email**: info@smiledentalclinic.com
- **Phone**: +91 98765 43210

## 📄 License

This project is proprietary software for Smile Dental Clinic, Pune.

---

**Built with ❤️ for better smiles in Pune** 🦷✨
>>>>>>> c15b823 (Dental clinic managemenet system)
