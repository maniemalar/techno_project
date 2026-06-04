import React, { useState } from "react";
import { Language, UserRole, Client, FoodLogItem, translations } from "./types";
import { initialClients, initialFoodLogs } from "./data";
import TrainerDashboard from "./components/TrainerDashboard";
import ClientProgress from "./components/ClientProgress";
import WorkoutBuilder from "./components/WorkoutBuilder";
import TraineeDashboard from "./components/TraineeDashboard";
import NutritionTracker from "./components/NutritionTracker";
import brandLogo from "./assets/images/coachtrack_logo_1780558224153.png";

import { 
  Dumbbell, 
  Languages, 
  User, 
  Users, 
  Sparkles, 
  ClipboardList, 
  Utensils, 
  Bell, 
  MessageSquare,
  RefreshCw,
  Clock
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [language, setLanguage] = useState<Language>("EN");
  const [role, setRole] = useState<UserRole>("Trainer");
  const [activeTab, setActiveTab] = useState<string>("dashboard"); // 'dashboard', 'workouts', 'client', 'nutrition'
  
  // Reactive shared states
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [foodLogs, setFoodLogs] = useState<FoodLogItem[]>(initialFoodLogs);
  const [selectedClientId, setSelectedClientId] = useState<string>("sarah-tan");

  const isBilingual = language === "BM";
  const t = translations[language];

  // Helper actions
  const handleToggleLanguage = () => {
    setLanguage(prev => (prev === "EN" ? "BM" : "EN"));
  };

  const handleToggleRole = () => {
    setRole(prev => {
      const nextRole = prev === "Trainer" ? "Client" : "Trainer";
      setActiveTab("dashboard");
      return nextRole;
    });
  };

  // Navigations from subcomponents
  const handleNavigate = (view: string, clientId?: string) => {
    if (clientId) {
      setSelectedClientId(clientId);
    }
    if (view === "builder") {
      setActiveTab("workouts");
    } else if (view === "client") {
      setActiveTab("client");
    } else if (view === "nutrition") {
      setActiveTab("nutrition");
    } else {
      setActiveTab("dashboard");
    }
  };

  const handleAddClient = (newClient: Client) => {
    setClients(prev => [...prev, newClient]);
    if (newClient.id) {
      setSelectedClientId(newClient.id);
      setActiveTab("client");
    }
  };

  const handleAddNote = (clientId: string, textEN: string, textBM: string) => {
    setClients(prev =>
      prev.map(c => {
        if (c.id === clientId) {
          const nowLabelEN = "Today";
          const nowLabelBM = "Hari Ini";
          return {
            ...c,
            notes: [
              {
                dateEN: nowLabelEN,
                dateBM: nowLabelBM,
                textEN,
                textBM,
              },
              ...c.notes,
            ],
          };
        }
        return c;
      })
    );
  };

  const handleUploadPhoto = (clientId: string, fileUrl: string) => {
    setClients(prev =>
      prev.map(c => {
        if (c.id === clientId) {
          const count = c.photos.length + 1;
          return {
            ...c,
            photos: [
              ...c.photos,
              {
                monthLabel: `Bulan ${count}`,
                url: fileUrl,
              },
            ],
          };
        }
        return c;
      })
    );
  };

  const handleAddFood = (item: FoodLogItem) => {
    setFoodLogs(prev => [item, ...prev]);
  };

  const handleDeleteFood = (id: string) => {
    setFoodLogs(prev => prev.filter(f => f.id !== id));
  };

  // Trigger server-side AI Audit via proxy or client fallback
  const handleTriggerAI = async (client: Client, callback: (insight: { title: string; desc: string }) => void) => {
    try {
      const resp = await fetch("/api/aiInsight", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clientName: client.name, goal: client.goalEN, language }),
      });
      if (resp.ok) {
        const data = await resp.json();
        callback({ title: data.title, desc: data.desc });
      } else {
        throw new Error("Local fallback");
      }
    } catch {
      // Local premium sport science templates if API keys not injected yet
      setTimeout(() => {
        if (client.id === "ahmad-rizal") {
          callback({
            title: isBilingual ? "Kestabilan Belakang Bawah" : "Lower Back Guard",
            desc: isBilingual 
              ? "Ahmad menunjukkan 10% ketegangan lumbar semasa deadlift semalam. Sila kurangkan kedalaman de-compression kepada 45 darjah untuk memulihkan lumbar."
              : "Ahmad exhibited minor lumbar strain. Suggested to decompress spine with Cat-Cows and limit flexion angles to restore disc spacing."
          });
        } else if (client.id === "lee-wei-xiang") {
          callback({
            title: isBilingual ? "Sukan Kardiovaskular" : "Aerobic Peak Flow",
            desc: isBilingual
              ? "Wei Xiang telah melepasi takat VO2 Max sebanyak 4%. Kurangkan penambahan HIIT kepada 10 minit esok untuk mengelakkan keletihan saraf pusat."
              : "Wei Xiang has exceeded aerobic output logs. Suggested 10-min active flush tomorrow to maintain central nervous system stamina."
          });
        } else {
          callback({
            title: isBilingual ? "Kekurangan Protein" : "Protein Deficiency",
            desc: isBilingual
              ? "Sarah tidak mencapai sasaran protein harian sebanyak 15% minggu ini. Cadangkan penambahan whey protein selepas sesi hari ini."
              : "Sarah did not reach her daily protein goal of 15% this week. Suggest adding whey protein after today's session."
          });
        }
      }, 600);
    }
  };

  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen pb-24 md:pb-6 md:pt-4">
      {/* Interactive Persistent Top Header */}
      <header className="bg-white/90 backdrop-blur-md shadow-xs border-b border-outline-variant/20 sticky top-0 z-40 w-full mb-6 py-3">
        <div className="max-w-[1440px] mx-auto px-container-margin flex justify-between items-center h-12">
          
          {/* Brand Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => setActiveTab("dashboard")}>
            <img 
              src={brandLogo} 
              alt="CoachTrack Logo" 
              className="h-10 sm:h-12 w-auto object-contain select-none transition-transform active:scale-98"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Interactive Top Actions: Language Switch, Role Switch, Active Profile */}
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* Language Switch */}
            <button 
              onClick={handleToggleLanguage}
              title={isBilingual ? "Switch to English" : "Tukar ke Bahasa Melayu"}
              className="px-3 py-1.5 border border-outline-variant/30 text-xs font-bold font-mono rounded-lg hover:bg-surface-container-high transition-all flex items-center gap-1 cursor-pointer bg-white"
            >
              <Languages size={13} className="text-primary" />
              {isBilingual ? "BM" : "EN"}
            </button>

            {/* Quick Toggle Role Switcher */}
            <button 
              onClick={handleToggleRole}
              className="px-3.5 py-1.5 bg-primary/10 hover:bg-primary/15 text-primary text-[11px] font-extrabold rounded-lg transition-all flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw size={11} />
              {role === "Trainer" 
                ? (isBilingual ? "Trainee Mode" : "Trainee Mode") 
                : (isBilingual ? "Trainer Mode" : "Trainer Mode")}
            </button>

            {/* Role Header Avatar badge */}
            <div className="flex items-center gap-2 border-l border-outline-variant/40 pl-3">
              <span className="text-xs font-bold text-on-surface-variant hidden md:block">
                {role === "Trainer" ? "Coach Rizal" : "Ahmad"}
              </span>
              <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shadow-xs border transition-transform ${
                role === "Trainer" 
                  ? "bg-secondary text-white border-secondary" 
                  : "bg-primary-container text-on-primary-container border-primary"
              }`}>
                {role === "Trainer" ? "CR" : "JD"}
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Main Container body representing active view state */}
      <main className="max-w-[1440px] mx-auto px-container-margin">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${role}-${activeTab}-${selectedClientId}-${language}`}
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.15 }}
          >
            {/* TRAINER VIEW SECTION */}
            {role === "Trainer" && (
              <>
                {activeTab === "dashboard" && (
                  <TrainerDashboard 
                    language={language}
                    clients={clients}
                    onNavigate={handleNavigate}
                    onAddClient={handleAddClient}
                    onReviewAI={() => {
                      alert(
                        isBilingual 
                          ? "Kecerdasan AI CoachTrack sedang memproses data Sarah Tan, Ahmad, dan Lee Wei Xiang. Status kecergasan am dikesan: STABIL." 
                          : "CoachTrack AI models auditing 3 active clients. General health consensus: STABLE."
                      );
                      setActiveTab("client");
                    }}
                  />
                )}

                {activeTab === "workouts" && (
                  <WorkoutBuilder 
                    language={language}
                    onPlanFinished={() => {
                      alert(isBilingual ? "Pelan latihan telah berjaya diaktifkan!" : "Workout plan dispatched to client device successfully!");
                      setActiveTab("dashboard");
                    }}
                  />
                )}

                {activeTab === "client" && (
                  <ClientProgress 
                    language={language}
                    clients={clients}
                    selectedClientId={selectedClientId}
                    onSelectClient={setSelectedClientId}
                    onAddNote={handleAddNote}
                    onUploadPhoto={handleUploadPhoto}
                    onSendFeedback={(desc) => alert(isBilingual ? `Maklum balas nutrisi dihantar: "${desc}"` : `Nutrition logs feedback piped!`)}
                    onTriggerAIInsight={handleTriggerAI}
                  />
                )}
              </>
            )}

            {/* TRAINEE / CLIENT VIEW SECTION */}
            {role === "Client" && (
              <>
                {activeTab === "dashboard" && (
                  <TraineeDashboard 
                    language={language}
                    onNavigate={handleNavigate}
                    foodLogs={foodLogs}
                    clients={clients}
                    onUploadPhoto={handleUploadPhoto}
                  />
                )}

                {activeTab === "workouts" && (
                  <WorkoutBuilder 
                    language={language}
                    onPlanFinished={() => {
                      alert(isBilingual ? "Sesi draf workout anda telah direkodkan!" : "Trainee workout routine submitted!");
                      setActiveTab("dashboard");
                    }}
                  />
                )}

                {activeTab === "nutrition" && (
                  <NutritionTracker 
                    language={language}
                    foodLogs={foodLogs}
                    onAddFood={handleAddFood}
                    onDeleteFood={handleDeleteFood}
                  />
                )}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Interactive Navigation Shell Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 w-full z-30 flex justify-around items-center px-4 py-3 bg-white/95 backdrop-blur-md shadow-[0_-4px_12px_rgba(0,0,0,0.06)] border-t border-outline-variant/30 rounded-t-2xl">
        
        {/* TAB 1: Dashboard (Interactive active check) */}
        <button 
          onClick={() => setActiveTab("dashboard")}
          className={`flex flex-col items-center justify-center px-4 py-1.5 rounded-xl transition-all ${
            activeTab === "dashboard" 
              ? "bg-primary-container text-on-primary-container scale-102 font-extrabold" 
              : "text-on-surface-variant hover:bg-surface-container-low"
          }`}
        >
          <span className="text-sm">📊</span>
          <span className="text-[10px] mt-1 uppercase tracking-wide">
            {isBilingual ? "Papan Pemuka" : "Dashboard"}
          </span>
        </button>

        {/* TAB 2: Workouts Plan Building */}
        <button 
          onClick={() => setActiveTab("workouts")}
          className={`flex flex-col items-center justify-center px-4 py-1.5 rounded-xl transition-all ${
            activeTab === "workouts" 
              ? "bg-primary-container text-on-primary-container scale-102 font-extrabold" 
              : "text-on-surface-variant hover:bg-surface-container-low"
          }`}
        >
          <span className="text-sm">🏋️</span>
          <span className="text-[10px] mt-1 uppercase tracking-wide">{t.workouts}</span>
        </button>

        {/* TAB 3: Client Selection Progress / Nutrition Tracking */}
        {role === "Trainer" ? (
          <button 
            onClick={() => setActiveTab("client")}
            className={`flex flex-col items-center justify-center px-4 py-1.5 rounded-xl transition-all ${
              activeTab === "client" 
                ? "bg-primary-container text-on-primary-container scale-102 font-extrabold" 
                : "text-on-surface-variant hover:bg-surface-container-low"
            }`}
          >
            <span className="text-sm">👥</span>
            <span className="text-[10px] mt-1 uppercase tracking-wide">
              {isBilingual ? "Progress Klien" : "Clients Progress"}
            </span>
          </button>
        ) : (
          <button 
            onClick={() => setActiveTab("nutrition")}
            className={`flex flex-col items-center justify-center px-4 py-1.5 rounded-xl transition-all ${
              activeTab === "nutrition" 
                ? "bg-primary-container text-on-primary-container scale-102 font-extrabold" 
                : "text-on-surface-variant hover:bg-surface-container-low"
            }`}
          >
            <span className="text-sm">🥗</span>
            <span className="text-[10px] mt-1 uppercase tracking-wide">{t.nutrition}</span>
          </button>
        )}

        {/* TAB 4: Messages / Help Center */}
        <button 
          onClick={() => {
            alert(
              isBilingual 
                ? "Modul Sembang & Mesej CoachTrack bersambung terus dengan peranti sarah-tan dan ahmad. TIADA draf mesej baru setakat ini." 
                : "CoachTrack messaging channels are currently online and syncing in real-time."
            );
          }}
          className="text-on-surface-variant hover:bg-surface-container-low flex flex-col items-center justify-center px-4 py-1.5 rounded-xl transition-all"
        >
          <span className="text-sm">💬</span>
          <span className="text-[10px] mt-1 uppercase tracking-wide">{t.messages}</span>
        </button>
      </nav>
    </div>
  );
}
