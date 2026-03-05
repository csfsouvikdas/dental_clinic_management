import { useState, useEffect } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { CheckCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "../../lib/supabase";

export function BookAppointmentPage() {
  const [formData, setFormData] = useState({
    name: "", 
    phone: "", 
    email: "", 
    date: "", 
    time: "", 
    service: "", 
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dbServices, setDbServices] = useState<{ id: number; name: string }[]>([]);
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [checkingSlots, setCheckingSlots] = useState(false);

  const allTimeSlots = [
    "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", 
    "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM"
  ];

  useEffect(() => {
    async function fetchServices() {
      const { data } = await supabase.from("services").select("*").order("name", { ascending: true });
      if (data) setDbServices(data);
    }
    fetchServices();
  }, []);

  useEffect(() => {
    async function checkAvailability() {
      if (!formData.date) return;
      setCheckingSlots(true);
      const { data, error } = await supabase
        .from("appointments")
        .select("time")
        .eq("date", formData.date)
        .neq("status", "cancelled"); 

      if (!error) {
        setBookedSlots(data.map((apt: any) => apt.time));
      }
      setCheckingSlots(false);
    }
    checkAvailability();
  }, [formData.date]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    // ✅ PHONE NUMBER LOGIC: Allow only 10 digits in the input state
    if (name === "phone") {
      const onlyNums = value.replace(/\D/g, ""); 
      if (onlyNums.length <= 10) {
        setFormData((prev) => ({ ...prev, [name]: onlyNums }));
      }
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
    
    if (name === "date") {
      setFormData((prev) => ({ ...prev, date: value, time: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.phone.length !== 10) {
      toast.error("Please enter a valid 10-digit phone number.");
      return;
    }

    setLoading(true);

    // ✅ FORMAT FOR RETELL AI: Add +91 prefix
    const finalPhoneNumber = `+91${formData.phone}`;

    try {
      const { error } = await supabase.from("appointments").insert([
        { 
          name: formData.name,
          phone: finalPhoneNumber,
          email: formData.email,
          date: formData.date,
          time: formData.time,
          service: formData.service,
          message: formData.message,
          status: "pending", 
          ai_status: "pending_call", 
          created_at: new Date().toISOString() 
        },
      ]);

      if (error) throw error;

      setSubmitted(true);
      toast.success("Request sent! Our AI will call you shortly.");
    } catch (error: any) {
      toast.error(`Error: ${error.message || "Booking failed"}`);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="py-20 text-center animate-in fade-in zoom-in duration-300">
        <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-800">Request Received!</h2>
        <p className="text-gray-600 mt-2 max-w-sm mx-auto">
          We've received your request for <strong>{formData.time}</strong> on <strong>{formData.date}</strong>. 
          Expect a call on <strong>+91 {formData.phone}</strong> shortly to confirm your visit.
        </p>
      </div>
    );
  }

  return (
    <div className="py-12 max-w-xl mx-auto px-4">
      <form onSubmit={handleSubmit} className="space-y-5 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        <div className="text-center space-y-2 mb-4">
          <h2 className="text-3xl font-black text-blue-900">Book a Visit</h2>
          <p className="text-gray-500 text-sm">Our AI assistant will call you to confirm.</p>
        </div>

        <div className="space-y-2">
          <Label className="font-bold">Full Name</Label>
          <Input 
            name="name" 
            placeholder="Full Name" 
            value={formData.name || ""} 
            onChange={handleChange} 
            required 
            disabled={loading} 
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="font-bold">Phone Number</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
                +91
              </span>
              <Input 
                name="phone" 
                value={formData.phone || ""}
                placeholder="9876543210" 
                onChange={handleChange} 
                required 
                disabled={loading} 
                className="pl-12" 
                type="tel"
              />
            </div>
            <p className="text-[10px] text-gray-400">Enter 10 digits only</p>
          </div>
          <div className="space-y-2">
            <Label className="font-bold">Email</Label>
            <Input 
              name="email" 
              type="email" 
              placeholder="Email Address" 
              value={formData.email || ""} 
              onChange={handleChange} 
              required 
              disabled={loading} 
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label className="font-bold">Service Required</Label>
          <select 
            name="service" 
            value={formData.service || ""} 
            onChange={handleChange} 
            required 
            className="w-full border p-2 rounded-lg bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
            disabled={loading}
          >
            <option value="">Select a Service</option>
            {dbServices.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="font-bold">Date</Label>
            <Input 
              name="date" 
              type="date" 
              value={formData.date || ""}
              min={new Date().toISOString().split("T")[0]} 
              onChange={handleChange} 
              required 
              disabled={loading} 
            />
          </div>
          <div className="space-y-2">
            <Label className="font-bold">Preferred Time</Label>
            <select 
              name="time" 
              value={formData.time || ""}
              onChange={handleChange} 
              required 
              disabled={loading || !formData.date || checkingSlots} 
              className="w-full border p-2 rounded-lg bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500 transition-all disabled:opacity-50"
            >
              <option value="">{checkingSlots ? "Checking..." : !formData.date ? "Pick a date first" : "Select Time"}</option>
              {allTimeSlots.map((t) => {
                const isBooked = bookedSlots.includes(t);
                return (
                  <option key={t} value={t} disabled={isBooked} className={isBooked ? "text-gray-300" : ""}>
                    {t} {isBooked ? "(Booked)" : ""}
                  </option>
                );
              })}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <Label className="font-bold text-gray-400 text-xs uppercase">Notes</Label>
          <Textarea 
            name="message" 
            value={formData.message || ""} 
            placeholder="Optional notes for the doctor..." 
            onChange={handleChange} 
            className="resize-none" 
            disabled={loading}
          />
        </div>

        <Button type="submit" disabled={loading || checkingSlots} className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-lg font-bold shadow-lg shadow-blue-100">
          {loading ? <Loader2 className="animate-spin mr-2" /> : "Request Appointment"}
        </Button>
      </form>
    </div>
  );
}