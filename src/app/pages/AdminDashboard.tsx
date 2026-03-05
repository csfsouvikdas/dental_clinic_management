import { useState, useEffect, useCallback } from "react";
import { 
  Users, CheckCircle, Trash2, RefreshCcw, AlertCircle, Plus, LayoutDashboard, Calendar, ClipboardList, Check, Loader2, Mail, PhoneCall, Verified, XCircle
} from "lucide-react";
import { Button } from "../components/ui/button";
import { toast } from "sonner";
import { supabase } from '../../lib/supabase';
import emailjs from "@emailjs/browser";

interface Appointment {
  id: number;
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  service: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  ai_status?: "calling" | "verified" | "failed" | "pending_call"; 
  created_at: string;
}

interface Service {
  id: number;
  name: string;
  created_at: string;
}

interface ContactMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
}

export function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [newServiceName, setNewServiceName] = useState("");
  const [selectedTab, setSelectedTab] = useState<"dashboard" | "appointments" | "services" | "messages">("dashboard");
  const [loading, setLoading] = useState(false);
  const [actionId, setActionId] = useState<number | null>(null);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) setIsAuthenticated(true);
    };
    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(!!session);
    });
    return () => subscription.unsubscribe();
  }, []);

  // ✅ Optimized Email Logic
  const sendEmailWithButton = async (apt: Appointment) => {
    if (!apt.email) return; 

    try {
      await emailjs.send(
        "service_x0xbbdi",
        "template_v8sg6ll",
        {
          name: apt.name, 
          service: apt.service,
          date: apt.date, 
          time: apt.time,
          email: apt.email, 
          status: "Confirmed",
        },
        "YjSBoTG_5KumcsA4-"
      );
      toast.success(`Confirmation email sent to ${apt.name}`);
    } catch (error) {
      console.error("Email failed:", error);
      toast.error("Manual update succeeded, but email failed to send.");
    }
  };

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [aptRes, servRes, msgRes] = await Promise.all([
        supabase.from('appointments').select('*').order('created_at', { ascending: false }),
        supabase.from('services').select('*').order('name', { ascending: true }),
        supabase.from('contact_messages').select('*').order('created_at', { ascending: false })
      ]);
        
      if (aptRes.error) throw aptRes.error;
      if (servRes.error) throw servRes.error;
      if (msgRes.error) throw msgRes.error;

      setAppointments(aptRes.data || []);
      setServices(servRes.data || []);
      setMessages(msgRes.data || []);
    } catch (err: any) {
      toast.error("Database Error: " + err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // ✅ REAL-TIME LISTENER: Detects EXTERNAL AI updates
  useEffect(() => {
    if (!isAuthenticated) return;
    loadData();

    const subscription = supabase.channel('admin-updates')
      .on('postgres_changes', { 
        event: 'UPDATE', 
        schema: 'public', 
        table: 'appointments' 
      }, (payload) => {
        const oldApt = payload.old as Appointment;
        const newApt = payload.new as Appointment;

        // Trigger email ONLY if status just flipped to confirmed externally (AI)
        if (oldApt.status !== 'confirmed' && newApt.status === 'confirmed') {
          // Check if it's already being handled by manual action to avoid double emails
          if (actionId !== newApt.id) {
            sendEmailWithButton(newApt);
          }
        }
        loadData();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'services' }, () => loadData())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'contact_messages' }, () => loadData())
      .subscribe();
      
    return () => { supabase.removeChannel(subscription); };
  }, [isAuthenticated, loadData, actionId]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) toast.error(error.message);
    else toast.success("Logged in successfully");
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Logged out");
  };

  // ✅ FIXED: Direct Email Trigger for Manual Confirmation
  const updateStatus = async (apt: Appointment, nextStatus: Appointment["status"]) => {
    try {
      setActionId(apt.id);
      const updateData: any = { status: nextStatus };
      
      if (nextStatus === 'confirmed') updateData.ai_status = 'verified';
      if (nextStatus === 'cancelled') updateData.ai_status = 'failed';

      const { error } = await supabase.from('appointments').update(updateData).eq('id', apt.id);
      if (error) throw error;
      
      // If manually confirming, send the email immediately
      if (nextStatus === 'confirmed') {
        await sendEmailWithButton({ ...apt, status: 'confirmed' });
      }
      
      toast.success(`Marked as ${nextStatus}`);
      loadData();
    } catch (err: any) {
      toast.error("Update failed: " + err.message);
    } finally {
      setActionId(null);
    }
  };

  const deleteAppointment = async (id: number) => {
    if (!confirm("Permanently delete this appointment?")) return;
    try {
      const { error } = await supabase.from('appointments').delete().eq('id', id);
      if (error) throw error;
      toast.success("Deleted successfully");
      loadData();
    } catch (err: any) {
      toast.error("Delete failed");
    }
  };

  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newServiceName.trim()) return;
    try {
      const { error } = await supabase.from('services').insert([{ name: newServiceName.trim() }]);
      if (error) throw error;
      toast.success("Service added");
      setNewServiceName("");
      loadData();
    } catch (err: any) {
      toast.error("Failed to add service");
    }
  };

  const handleDeleteService = async (id: number) => {
    if (!confirm("Delete this service?")) return;
    try {
      const { error } = await supabase.from('services').delete().eq('id', id);
      if (error) throw error;
      toast.success("Service removed");
      loadData();
    } catch (err: any) {
      toast.error("Failed to remove service");
    }
  };

  const handleDeleteMessage = async (id: number) => {
    if (!confirm("Delete this message?")) return;
    try {
      const { error } = await supabase.from('contact_messages').delete().eq('id', id);
      if (error) throw error;
      toast.success("Message deleted");
      loadData();
    } catch (err: any) {
      toast.error("Failed to delete message");
    }
  };

  const stats = {
    total: appointments.length,
    pending: appointments.filter(a => a.status === "pending").length,
    confirmed: appointments.filter(a => a.status === "confirmed").length,
    aiVerifying: appointments.filter(a => a.ai_status === "calling").length,
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border">
          <h1 className="text-2xl font-bold text-center mb-6">Admin Login</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Admin Email" className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500" required />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500" required />
            <Button type="submit" className="w-full bg-blue-600" disabled={loading}>{loading ? "Logging in..." : "Login"}</Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6 flex justify-between items-center border">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <LayoutDashboard className="text-blue-600" /> Management Dashboard
          </h1>
          <div className="flex gap-2">
            <Button onClick={loadData} variant="outline" size="sm" disabled={loading}>
              <RefreshCcw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} /> Refresh
            </Button>
            <Button onClick={handleLogout} variant="outline" size="sm" className="text-red-600">Logout</Button>
          </div>
        </div>

        <div className="bg-white rounded-t-xl border flex overflow-x-auto">
          {[
            { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
            { id: "appointments", label: "Appointments", icon: Calendar },
            { id: "services", label: "Services", icon: ClipboardList },
            { id: "messages", label: "Messages", icon: Mail }
          ].map((tab) => (
            <button key={tab.id} onClick={() => setSelectedTab(tab.id as any)} className={`px-6 py-4 text-sm font-bold flex items-center gap-2 border-b-2 transition-colors ${selectedTab === tab.id ? "text-blue-600 border-blue-600 bg-blue-50/50" : "text-gray-500 border-transparent hover:bg-gray-50"}`}>
              <tab.icon className="w-4 h-4" /> {tab.label}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-b-xl shadow-sm p-6 border-x border-b">
          {selectedTab === "dashboard" && (
            <div className="space-y-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard label="Total" value={stats.total} color="text-blue-600" bg="bg-blue-50" />
                <StatCard label="Pending" value={stats.pending} color="text-yellow-600" bg="bg-yellow-50" />
                <StatCard label="AI Verifying" value={stats.aiVerifying} color="text-cyan-600" bg="bg-cyan-50" />
                <StatCard label="Confirmed" value={stats.confirmed} color="text-green-600" bg="bg-green-50" />
              </div>
            </div>
          )}

          {selectedTab === "appointments" && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-gray-400 border-b">
                  <tr>
                    <th className="pb-4 font-bold">Patient</th>
                    <th className="pb-4 font-bold">Service</th>
                    <th className="pb-4 font-bold">Schedule</th>
                    <th className="pb-4 font-bold">AI Status</th>
                    <th className="pb-4 font-bold">Status</th>
                    <th className="pb-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {appointments.map((apt) => (
                    <tr key={apt.id} className="hover:bg-gray-50">
                      <td className="py-4 font-medium">{apt.name}<br/><span className="text-xs text-gray-400 font-normal">{apt.phone}</span></td>
                      <td className="py-4">{apt.service}</td>
                      <td className="py-4">{apt.date}<br/><span className="text-xs text-gray-400">{apt.time}</span></td>
                      <td className="py-4">
                        {apt.ai_status === 'calling' ? (
                          <span className="flex items-center gap-1 text-cyan-600 font-bold animate-pulse">
                            <PhoneCall className="w-3 h-3" /> calling...
                          </span>
                        ) : apt.ai_status === 'verified' ? (
                           <span className="flex items-center gap-1 text-green-600 font-bold">
                            <Verified className="w-3 h-3" /> verified
                          </span>
                        ) : apt.ai_status === 'failed' ? (
                          <span className="flex items-center gap-1 text-red-400">
                            <XCircle className="w-3 h-3" /> failed
                          </span>
                        ) : (
                          <span className="text-gray-400 text-xs italic">{apt.ai_status || 'idle'}</span>
                        )}
                      </td>
                      <td className="py-4">
                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                          apt.status === 'completed' ? 'bg-purple-100 text-purple-700' : 
                          apt.status === 'confirmed' ? 'bg-green-100 text-green-700' : 
                          apt.status === 'cancelled' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>{apt.status}</span>
                      </td>
                      <td className="py-4">
                        <div className="flex justify-center gap-2">
                          {actionId === apt.id ? <Loader2 className="w-4 h-4 animate-spin text-gray-400" /> : (
                            <>
                              {apt.status === 'pending' && (
                                <>
                                  <button onClick={() => updateStatus(apt, 'confirmed')} className="p-2 text-blue-600 hover:bg-blue-50 rounded-full" title="Confirm"><CheckCircle className="w-4 h-4" /></button>
                                  <button onClick={() => updateStatus(apt, 'cancelled')} className="p-2 text-red-500 hover:bg-red-50 rounded-full" title="Cancel"><XCircle className="w-4 h-4" /></button>
                                </>
                              )}
                              {apt.status === 'confirmed' && (
                                <button onClick={() => updateStatus(apt, 'completed')} className="p-2 text-green-600 hover:bg-green-50 rounded-full" title="Complete"><Check className="w-4 h-4" /></button>
                              )}
                              <button onClick={() => deleteAppointment(apt.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-full" title="Delete"><Trash2 className="w-4 h-4" /></button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {selectedTab === "services" && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="bg-gray-50 p-6 rounded-xl border">
                <form onSubmit={handleAddService} className="flex gap-2">
                  <input type="text" value={newServiceName} onChange={(e) => setNewServiceName(e.target.value)} placeholder="New Service Name" className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                  <Button type="submit" disabled={!newServiceName.trim()}><Plus className="w-4 h-4 mr-1" /> Add Service</Button>
                </form>
              </div>
              <div className="divide-y border rounded-xl overflow-hidden shadow-sm">
                {services.map((service) => (
                  <div key={service.id} className="flex justify-between items-center p-4 bg-white">
                    <span className="font-medium">{service.name}</span>
                    <button onClick={() => handleDeleteService(service.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-full"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedTab === "messages" && (
            <div className="space-y-4">
              {messages.length === 0 ? <div className="text-center py-12 text-gray-500">No messages found.</div> : (
                <div className="grid gap-4">
                  {messages.map((msg) => (
                    <div key={msg.id} className="bg-white p-6 rounded-xl border shadow-sm relative group hover:border-blue-200 transition-colors">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-bold text-gray-900">{msg.name}</h3>
                          <p className="text-sm text-blue-600 font-medium">{msg.email}</p>
                          <h4 className="font-bold text-gray-800 mt-1">{msg.subject}</h4>
                        </div>
                        <span className="text-xs text-gray-400">{new Date(msg.created_at).toLocaleDateString()}</span>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed mt-4 bg-gray-50 p-4 rounded-lg">{msg.message}</p>
                      <button onClick={() => handleDeleteMessage(msg.id)} className="absolute top-4 right-4 p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, color, bg }: { label: string, value: number, color: string, bg: string }) {
  return (
    <div className={`p-6 rounded-2xl border ${bg}`}>
      <p className={`text-sm font-bold uppercase ${color} mb-1 opacity-70`}>{label}</p>
      <p className={`text-3xl font-black ${color}`}>{value}</p>
    </div>
  );
}