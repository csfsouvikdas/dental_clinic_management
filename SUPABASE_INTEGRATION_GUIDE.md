# 🔌 Supabase Integration Guide

## Complete Step-by-Step Guide to Connect Your Dental Clinic Website to Supabase

This guide will help you connect the Smile Dental Clinic website to Supabase for full backend functionality.

---

## 📋 Prerequisites

- A Supabase account (free tier is sufficient)
- Node.js 18+ installed
- Basic understanding of environment variables

---

## 🚀 Step 1: Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign up or log in
4. Click "New Project"
5. Fill in:
   - **Name**: Smile Dental Clinic
   - **Database Password**: Choose a strong password (save it!)
   - **Region**: Choose closest to Pune (Asia South - Mumbai)
   - **Pricing Plan**: Free (or Pro if needed)
6. Click "Create new project"
7. Wait 2-3 minutes for setup

---

## 🗄️ Step 2: Set Up Database

1. In your Supabase dashboard, click **SQL Editor** (left sidebar)
2. Click **New Query**
3. Copy the entire content from `database-schema.sql` file
4. Paste it into the SQL editor
5. Click **Run** or press `Ctrl+Enter`
6. You should see "Success. No rows returned" - this is correct!
7. Click **Table Editor** to verify all tables are created:
   - appointments
   - services
   - testimonials
   - contact_messages
   - admin_users
   - clinic_settings

---

## 🔐 Step 3: Create Admin User

### 3.1 Create Auth User
1. Go to **Authentication** → **Users**
2. Click **Add User** → **Create new user**
3. Enter:
   - **Email**: admin@smiledentalclinic.com (or your email)
   - **Password**: Choose a secure password
   - **Auto Confirm User**: Yes (toggle on)
4. Click **Create user**
5. **Copy the User ID** (looks like: `a1b2c3d4-e5f6-7890-abcd-ef1234567890`)

### 3.2 Add to Admin Table
1. Go to **SQL Editor**
2. Run this query (replace `YOUR_USER_ID` and `YOUR_EMAIL`):

```sql
INSERT INTO admin_users (id, email, full_name, role)
VALUES (
  'YOUR_USER_ID',
  'YOUR_EMAIL',
  'Dr. Anjali Mehta',
  'super_admin'
);
```

---

## 🔑 Step 4: Get API Keys

1. Go to **Project Settings** (gear icon, bottom left)
2. Click **API** in the sidebar
3. You'll see:
   - **Project URL** (like: `https://abcdefgh.supabase.co`)
   - **anon public** key (starts with `eyJ...`)
4. **Copy both values** - you'll need them soon!

---

## 💻 Step 5: Install Supabase in Your Project

Open your terminal in the project directory and run:

```bash
npm install @supabase/supabase-js
```

---

## 📝 Step 6: Create Environment File

1. In your project root, create a file named `.env.local`
2. Add these lines (replace with your actual values):

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

3. Save the file
4. **Important**: Add `.env.local` to your `.gitignore` file!

---

## 🔧 Step 7: Create Supabase Client

Create a new file: `/src/lib/supabase.ts`

```typescript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database Types
export interface Appointment {
  id: number
  name: string
  phone: string
  email: string | null
  date: string
  time: string
  service: string
  message: string | null
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  created_at: string
  updated_at: string
}

export interface Service {
  id: number
  title: string
  description: string | null
  price: string | null
  duration: string | null
  icon: string | null
  features: string[]
  is_active: boolean
  display_order: number
}

export interface Testimonial {
  id: number
  name: string
  location: string | null
  rating: number
  text: string
  service: string | null
  image_url: string | null
  is_featured: boolean
  is_published: boolean
}
```

---

## 📱 Step 8: Update Components

### 8.1 Update Appointment Booking

Edit `/src/app/pages/BookAppointmentPage.tsx`:

```typescript
import { supabase } from "../lib/supabase";

// Inside BookAppointmentPage component
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    const { data, error } = await supabase
      .from('appointments')
      .insert([{
        name: formData.name,
        phone: formData.phone,
        email: formData.email || null,
        date: formData.date,
        time: formData.time,
        service: formData.service,
        message: formData.message || null,
      }])
      .select();
      
    if (error) throw error;
    
    setSubmitted(true);
    toast.success("Appointment request submitted successfully!");
    
    // Optional: Trigger email notification
    // await supabase.functions.invoke('send-appointment-email', {
    //   body: { appointment: data[0] }
    // });
    
  } catch (error) {
    console.error('Error booking appointment:', error);
    toast.error('Failed to book appointment. Please try again.');
  }
};
```

### 8.2 Update Admin Dashboard

Edit `/src/app/pages/AdminDashboard.tsx`:

```typescript
import { supabase } from "../lib/supabase";

// Replace loadAppointments function
const loadAppointments = async () => {
  try {
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .order('created_at', { ascending: false });
      
    if (error) throw error;
    
    if (data) {
      setAppointments(data);
    }
  } catch (error) {
    console.error('Error loading appointments:', error);
    toast.error('Failed to load appointments');
  }
};

// Replace updateAppointmentStatus function
const updateAppointmentStatus = async (id: number, status: string) => {
  try {
    const { error } = await supabase
      .from('appointments')
      .update({ status })
      .eq('id', id);
      
    if (error) throw error;
    
    await loadAppointments();
    toast.success(`Appointment ${status}!`);
  } catch (error) {
    console.error('Error updating appointment:', error);
    toast.error('Failed to update appointment');
  }
};

// Replace deleteAppointment function
const deleteAppointment = async (id: number) => {
  try {
    const { error } = await supabase
      .from('appointments')
      .delete()
      .eq('id', id);
      
    if (error) throw error;
    
    await loadAppointments();
    toast.success('Appointment deleted!');
  } catch (error) {
    console.error('Error deleting appointment:', error);
    toast.error('Failed to delete appointment');
  }
};

// Add real-time subscription
useEffect(() => {
  if (isAuthenticated) {
    loadAppointments();
    
    // Subscribe to real-time changes
    const subscription = supabase
      .channel('appointments-channel')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'appointments'
        },
        (payload) => {
          console.log('Change received!', payload);
          loadAppointments();
        }
      )
      .subscribe();
      
    return () => {
      subscription.unsubscribe();
    };
  }
}, [isAuthenticated]);

// Update authentication
const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email, // Add email input
      password: password,
    });
    
    if (error) throw error;
    
    // Check if user is admin
    const { data: adminData, error: adminError } = await supabase
      .from('admin_users')
      .select('*')
      .eq('id', data.user.id)
      .single();
      
    if (adminError || !adminData?.is_active) {
      throw new Error('Unauthorized');
    }
    
    setIsAuthenticated(true);
    toast.success("Login successful!");
  } catch (error) {
    console.error('Login error:', error);
    toast.error("Invalid credentials!");
  }
};
```

### 8.3 Update Contact Form

Edit `/src/app/pages/ContactPage.tsx`:

```typescript
import { supabase } from "../lib/supabase";

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    const { error } = await supabase
      .from('contact_messages')
      .insert([formData]);
      
    if (error) throw error;
    
    toast.success("Message sent successfully! We'll get back to you soon.");
    
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  } catch (error) {
    console.error('Error sending message:', error);
    toast.error('Failed to send message. Please try again.');
  }
};
```

---

## 📧 Step 9: Set Up Email Notifications (Optional)

### 9.1 Enable Email Service

1. Go to **Project Settings** → **Auth**
2. Scroll to **SMTP Settings**
3. Enable custom SMTP or use a service like:
   - Resend (recommended)
   - SendGrid
   - AWS SES

### 9.2 Create Edge Function

1. Install Supabase CLI:
```bash
npm install -g supabase
```

2. Initialize Supabase locally:
```bash
supabase init
```

3. Create a new function:
```bash
supabase functions new send-appointment-email
```

4. Edit `supabase/functions/send-appointment-email/index.ts`:

```typescript
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

serve(async (req) => {
  try {
    const { appointment } = await req.json()
    
    // Send email to clinic
    // await sendEmailToClinic(appointment)
    
    // Send confirmation email to patient
    // await sendEmailToPatient(appointment)
    
    return new Response(
      JSON.stringify({ success: true }),
      { headers: { "Content-Type": "application/json" } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    )
  }
})
```

5. Deploy the function:
```bash
supabase functions deploy send-appointment-email
```

---

## 🧪 Step 10: Test Everything

### Test Appointment Booking
1. Go to `/book-appointment`
2. Fill out the form
3. Submit
4. Check Supabase dashboard → **Table Editor** → **appointments**
5. Your appointment should appear!

### Test Admin Dashboard
1. Go to `/admin`
2. Login with your admin credentials
3. You should see the appointment you just created
4. Try updating its status
5. Try deleting it

### Test Real-time Updates
1. Open admin dashboard in one browser tab
2. Create a new appointment in another tab
3. Watch the admin dashboard update automatically!

---

## 🔒 Step 11: Security Checklist

Before going live, ensure:

- [ ] All RLS policies are enabled
- [ ] Environment variables are not committed to Git
- [ ] Admin users table is protected
- [ ] Test all CRUD operations
- [ ] Email notifications are working
- [ ] HTTPS is enabled on your domain
- [ ] Rate limiting is configured
- [ ] Backup strategy is in place

---

## 🚀 Step 12: Deploy to Production

### Deploy to Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Deploy!

### Deploy to Netlify

1. Build your project:
```bash
npm run build
```

2. Go to [netlify.com](https://netlify.com)
3. Drag and drop `dist` folder
4. Add environment variables in Site Settings
5. Done!

---

## 📊 Step 13: Monitor and Maintain

### Monitor Usage
- Check Supabase dashboard → **Database** → **Usage**
- Monitor API requests
- Check for errors in logs

### Regular Maintenance
- Backup database weekly
- Review appointments regularly
- Update services and pricing
- Moderate testimonials
- Respond to contact messages

---

## 🆘 Troubleshooting

### "Missing environment variables"
- Restart your dev server after adding `.env.local`
- Make sure file name is exactly `.env.local`

### "Row Level Security policy violation"
- Check if user is in `admin_users` table
- Verify RLS policies are correct

### Appointments not showing
- Check browser console for errors
- Verify Supabase connection
- Check RLS policies

### Real-time not working
- Enable Realtime in Supabase dashboard
- Check subscription code

---

## 📞 Support

Need help? Contact:
- **Email**: support@smiledentalclinic.com
- **Phone**: +91 98765 43210

---

## 🎉 Congratulations!

Your dental clinic website is now fully connected to Supabase with:
- ✅ Appointment booking system
- ✅ Admin dashboard
- ✅ Real-time updates
- ✅ Secure authentication
- ✅ Database storage
- ✅ Ready for email notifications

**Your patients can now book appointments online, and you can manage everything from your admin dashboard!** 🦷✨
