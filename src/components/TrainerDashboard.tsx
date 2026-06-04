import React, { useState } from "react";
import { SessionItem, AlertItem, PendingUpdate, Client, Language } from "../types";
import { staticSessions, staticAlerts, staticPendingUpdates } from "../data";
import { 
  UserPlus, 
  Calendar, 
  Sparkles, 
  ChevronRight, 
  ClipboardList, 
  BellRing, 
  Smile, 
  X, 
  TrendingDown, 
  Zap, 
  Flame, 
  AlertTriangle 
} from "lucide-react";
import { motion } from "motion/react";

interface TrainerDashboardProps {
  language: Language;
  onNavigate: (view: string, clientId?: string) => void;
  clients: Client[];
  onAddClient: (newClient: Client) => void;
  onReviewAI: () => void;
}

export default function TrainerDashboard({
  language,
  onNavigate,
  clients,
  onAddClient,
  onReviewAI,
}: TrainerDashboardProps) {
  const [sessions, setSessions] = useState<SessionItem[]>(staticSessions);
  const [alerts, setAlerts] = useState<AlertItem[]>(staticAlerts);
  const [pendingUpdates, setPendingUpdates] = useState<PendingUpdate[]>(staticPendingUpdates);
  
  // Modals state
  const [isAddClientOpen, setIsAddClientOpen] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  
  // Add Client Form state
  const [newClientName, setNewClientName] = useState("");
  const [newClientGoal, setNewClientGoal] = useState("Fat Loss");
  const [newClientWeight, setNewClientWeight] = useState("");
  const [newClientTarget, setNewClientTarget] = useState("");
  const [newClientLevel, setNewClientLevel] = useState<"Beginner" | "Intermediate" | "Advanced">("Intermediate");

  const isBilingual = language === "BM";

  const toggleSessionStatus = (id: string) => {
    setSessions(prev =>
      prev.map(s => {
        if (s.id === id) {
          return {
            ...s,
            status: s.status === "CONFIRMED" ? "PENDING" : "CONFIRMED",
          };
        }
        return s;
      })
    );
  };

  const handleAddClientSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClientName || !newClientWeight) return;

    const parsedWeight = parseFloat(newClientWeight);
    const parsedTarget = parseFloat(newClientTarget) || parsedWeight - 5;

    const newClient: Client = {
      id: newClientName.toLowerCase().replace(/\s+/g, "-"),
      name: newClientName,
      goalEN: newClientGoal,
      goalBM: newClientGoal === "Fat Loss" ? "Pengurangan Lemak" : newClientGoal === "Muscle Gain" ? "Pertambahan Otot" : "Daya Tahan",
      targetWeight: parsedTarget,
      currentWeight: parsedWeight,
      progressPercentage: 40,
      nextSessionEN: "Tomorrow",
      nextSessionBM: "Esok",
      level: newClientLevel,
      weightHistory: [
        { month: "MAY", weight: parsedWeight + 1.2 },
        { month: "JUN", weight: parsedWeight + 0.5 },
        { month: "JUL", weight: parsedWeight },
      ],
      photos: [],
      notes: [],
    };

    onAddClient(newClient);
    setIsAddClientOpen(false);
    
    // Clear inputs
    setNewClientName("");
    setNewClientWeight("");
    setNewClientTarget("");
  };

  return (
    <div className="space-y-stack-lg max-w-5xl mx-auto px-1">
      {/* Welcome Hero Card */}
      <motion.section 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-stack-lg bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 relative overflow-hidden shadow-sm"
      >
        <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
          <ClipboardList size={140} className="text-primary" />
        </div>
        <div className="relative z-10 space-y-1">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary-container text-on-primary-container uppercase tracking-wider">
            <Smile size={12} /> Coach Workspace
          </span>
          <h2 className="font-headline-lg text-headline-lg-mobile text-on-surface mt-2">
            {isBilingual ? "Selamat Pagi, Coach Rizal" : "Selamat Pagi, Coach Rizal"}
          </h2>
          <p className="font-body-md text-on-surface-variant max-w-xl">
            {isBilingual 
              ? "Berikut adalah ringkasan hari ini, 14 Jun. Mari bantu klien anda mencapai sasaran mereka!" 
              : "Here's your coaching blueprint for today, June 14th. Keep guiding your trainees to excellence!"}
          </p>
        </div>
      </motion.section>

      {/* Quick Actions Bento */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-stack-lg">
        <button 
          onClick={() => setIsAddClientOpen(true)}
          className="flex flex-col items-center justify-center p-5 bg-primary text-on-primary rounded-xl shadow-[0_4px_12px_rgba(0,104,119,0.15)] hover:scale-102 hover:shadow-lg transition-all text-center group"
        >
          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <UserPlus size={22} className="text-on-primary" />
          </div>
          <span className="font-label-lg font-bold">{isBilingual ? "Tambah Klien" : "Add Client"}</span>
        </button>

        <button 
          onClick={() => onNavigate("builder", "amirul-hakim")}
          className="flex flex-col items-center justify-center p-5 bg-secondary text-on-secondary rounded-xl shadow-[0_4px_12px_rgba(73,96,123,0.15)] hover:scale-102 hover:shadow-lg transition-all text-center group"
        >
          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <ClipboardList size={22} className="text-on-secondary" />
          </div>
          <span className="font-label-lg font-bold">{isBilingual ? "Agih Workout" : "Assign Workout"}</span>
        </button>

        <button 
          onClick={() => alert(isBilingual ? "Peringatan telah dihantar kepada semua klien dengan sesi pending!" : "Reminders dispatched to all trainees pending check-in!")}
          className="flex flex-col items-center justify-center p-5 bg-surface-container-high text-on-surface rounded-xl shadow-sm border border-outline-variant/30 hover:scale-102 hover:shadow-md transition-all text-center group"
        >
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <BellRing size={22} className="text-primary" />
          </div>
          <span className="font-label-lg font-bold text-on-surface-variant">{isBilingual ? "Hantar Peringatan" : "Send Reminder"}</span>
        </button>

        <button 
          onClick={onReviewAI}
          className="flex flex-col items-center justify-center p-5 bg-primary-container text-on-primary-container rounded-xl shadow-sm hover:scale-102 hover:shadow-md transition-all text-center group relative overflow-hidden"
        >
          <div className="absolute top-1 right-1">
            <span className="bg-primary hover:bg-surface-tint text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase">
              Live
            </span>
          </div>
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform text-primary">
            <Sparkles size={22} />
          </div>
          <span className="font-label-lg font-extrabold text-on-primary-container flex items-center gap-1">
            {isBilingual ? "Review AI" : "Review AI"}
          </span>
        </button>
      </section>

      {/* Main Grid: Sessions on Left, Alerts on Right */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Today's Sessions Column */}
        <div className="md:col-span-8">
          <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/20 shadow-sm flex flex-col h-full">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                {isBilingual ? "Sesi Hari Ini" : "Today's Sessions"}
              </h3>
              <button 
                onClick={() => setIsCalendarOpen(true)}
                className="text-primary hover:text-surface-tint font-label-lg font-bold flex items-center gap-1.5 hover:underline"
              >
                <Calendar size={16} />
                {isBilingual ? "Lihat Kalendar" : "View Calendar"}
              </button>
            </div>

            <div className="space-y-3 flex-grow">
              {sessions.map((session) => (
                <div 
                  key={session.id}
                  className="flex items-center justify-between p-4 border border-outline-variant rounded-xl hover:bg-surface-container-low transition-all group duration-150"
                >
                  <div className="flex items-center">
                    <div className={`w-12 h-12 rounded-full ${session.bgClass} ${session.textClass} flex items-center justify-center font-bold text-lg mr-4 shadow-sm`}>
                      {session.initials}
                    </div>
                    <div>
                      <h4 className="font-label-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                        {session.clientName}
                      </h4>
                      <p className="font-body-sm text-on-surface-variant flex items-center gap-1.5 mt-0.5">
                        <span className="text-[11px] font-mono tracking-wider bg-surface-container-high px-1.5 py-0.2 rounded-md font-semibold text-outline">
                          {session.time}
                        </span> 
                        • {isBilingual ? session.typeBM : session.typeEN}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => toggleSessionStatus(session.id)}
                      className={`text-[10px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider transition-colors shadow-sm cursor-pointer ${
                        session.status === "CONFIRMED" 
                          ? "bg-green-100 text-green-800 border border-green-200" 
                          : "bg-amber-100 text-amber-800 border border-amber-200"
                      }`}
                    >
                      {session.status}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Column: Alerts & Pending Updates */}
        <div className="md:col-span-4 space-y-gutter">
          {/* Alerts Card */}
          <div className="bg-white p-6 rounded-2xl border-l-[6px] border-error shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <AlertTriangle className="text-error" size={20} />
              <h3 className="font-label-lg font-bold text-error uppercase tracking-wider">
                {isBilingual ? "Amaran & Alert" : "Alerts"}
              </h3>
            </div>
            
            <ul className="space-y-4">
              {alerts.map(alert => (
                <li key={alert.id} className="flex items-start gap-3 border-b border-outline-variant/20 pb-3 last:border-0 last:pb-0">
                  <div className="p-1.5 bg-error-container text-error rounded-lg mt-0.5">
                    {alert.icon === "event_busy" ? <Calendar size={14} /> : <ClipboardList size={14} />}
                  </div>
                  <div>
                    <p className="font-body-sm font-bold text-on-surface">
                      {isBilingual ? alert.titleBM : alert.titleEN}
                    </p>
                    <p className="font-body-sm text-on-surface-variant mt-0.5 text-xs">
                      {isBilingual ? alert.subtitleBM : alert.subtitleEN}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Pending Updates Card */}
          <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 shadow-sm">
            <h3 className="font-label-lg font-extrabold text-on-surface mb-4 uppercase tracking-wider">
              {isBilingual ? "Kemas Kini Tertunda" : "Pending Updates"}
            </h3>
            
            <div className="space-y-3">
              {pendingUpdates.map(update => (
                <div 
                  key={update.id} 
                  className="bg-white p-3.5 rounded-xl border border-outline-variant/30 flex items-center justify-between hover:border-primary-container hover:shadow-sm transition-all text-left"
                >
                  <div>
                    <p className="font-label-md font-bold text-on-surface">{update.name}</p>
                    <p className="text-xs text-on-surface-variant font-medium mt-0.5">
                      {isBilingual ? update.typeBM : update.typeEN}
                    </p>
                  </div>
                  <button 
                    onClick={() => onNavigate("client", "sarah-tan")}
                    className="p-1.5 text-primary hover:bg-primary/10 rounded-full transition-colors"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MODAL: Calendar Mock */}
      {isCalendarOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white max-w-md w-full rounded-2xl shadow-xl overflow-hidden p-6 relative border border-outline-variant/30"
          >
            <button 
              onClick={() => setIsCalendarOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-surface-container-high text-on-surface"
            >
              <X size={20} />
            </button>
            <h3 className="font-headline-sm text-primary mb-4 flex items-center gap-2">
              <Calendar /> {isBilingual ? "Sesi Schedular" : "Coaching Calendar"}
            </h3>
            
            {/* Simple Grid Calendar */}
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold mb-4">
              {["Is", "Se", "Ra", "Kh", "Ju", "Sa", "Ah"].map(day => (
                <div key={day} className="text-outline py-1">{day}</div>
              ))}
              {Array.from({ length: 30 }, (_, i) => i + 1).map(day => (
                <button 
                  key={day} 
                  onClick={() => alert(`Sesi dijadualkan untuk hari ke-${day}`)}
                  className={`py-2 rounded-lg transition-colors cursor-pointer ${
                    day === 14 
                      ? "bg-primary text-white font-extrabold" 
                      : day % 5 === 0 
                      ? "bg-secondary-container text-on-secondary-container" 
                      : "hover:bg-surface-container-low text-on-surface"
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
            
            <div className="bg-surface-container p-3 rounded-xl space-y-2">
              <p className="text-xs font-bold text-primary flex items-center gap-1">
                <Zap size={12} fill="currentColor" /> {isBilingual ? "Sesi Terdekat" : "Next Sessions"}
              </p>
              <p className="text-xs text-on-surface-variant font-medium">10:30 AM - Lim Wei (Penilaian Kekuatan)</p>
              <p className="text-xs text-on-surface-variant font-medium">04:00 PM - Nurul Kamilia (HIIT Session)</p>
            </div>
          </motion.div>
        </div>
      )}

      {/* MODAL: Add Client */}
      {isAddClientOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white max-w-md w-full rounded-2xl shadow-xl p-6 relative border border-outline-variant/30"
          >
            <button 
              onClick={() => setIsAddClientOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-surface-container-high text-on-surface"
            >
              <X size={20} />
            </button>

            <h3 className="font-headline-sm text-primary mb-5 flex items-center gap-2">
              <UserPlus /> {isBilingual ? "Daftar Klien Baru" : "Register New Trainee"}
            </h3>

            <form onSubmit={handleAddClientSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-on-surface-variant mb-1">
                  {isBilingual ? "Nama Penuh Klien" : "Client Full Name"} *
                </label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Amirul Hakim, Lim Wei"
                  value={newClientName}
                  onChange={(e) => setNewClientName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:border-primary text-sm focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">
                    {isBilingual ? "Kategori Sasaran" : "Primary Goal"}
                  </label>
                  <select 
                    value={newClientGoal}
                    onChange={(e) => setNewClientGoal(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none text-sm"
                  >
                    <option value="Fat Loss">{isBilingual ? "Kurangkan Lemak" : "Fat Loss"}</option>
                    <option value="Muscle Gain">{isBilingual ? "Tambah Otot" : "Muscle Gain"}</option>
                    <option value="Endurance">{isBilingual ? "Daya Tahan" : "Endurance"}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">
                    {isBilingual ? "Tahap Latihan" : "Fitness Level"}
                  </label>
                  <select 
                    value={newClientLevel}
                    onChange={(e) => setNewClientLevel(e.target.value as any)}
                    className="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none text-sm"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">
                    {isBilingual ? "Berat Semasa (kg)" : "Current Weight (kg)"} *
                  </label>
                  <input 
                    type="number" 
                    step="0.1"
                    required
                    placeholder="e.g. 78.5"
                    value={newClientWeight}
                    onChange={(e) => setNewClientWeight(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none text-sm select-auto"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">
                    {isBilingual ? "Berat Sasaran (kg)" : "Target Weight (kg)"}
                  </label>
                  <input 
                    type="number" 
                    step="0.1"
                    placeholder="e.g. 70.0"
                    value={newClientTarget}
                    onChange={(e) => setNewClientTarget(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none text-sm select-auto"
                  />
                </div>
              </div>

              <div className="flex gap-3 justify-end pt-4 border-t border-outline-variant/30">
                <button 
                  type="button" 
                  onClick={() => setIsAddClientOpen(false)}
                  className="px-4 py-2 rounded-lg text-sm font-semibold hover:bg-surface-container-high text-on-surface-variant"
                >
                  {isBilingual ? "Batal" : "Cancel"}
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2 rounded-lg text-sm font-bold bg-primary text-white hover:bg-surface-tint shadow-md"
                >
                  {isBilingual ? "Daftar Klien" : "Add Client"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
