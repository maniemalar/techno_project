import React, { useState } from "react";
import { Language, translations, FoodLogItem, Client } from "../types";
import { 
  Flame, 
  TrendingDown, 
  Utensils, 
  Lightbulb, 
  ArrowRight, 
  Camera, 
  History, 
  MessageSquare, 
  Play, 
  CheckCircle,
  Clock,
  Send,
  X,
  Sparkles
} from "lucide-react";
import { motion } from "motion/react";

interface TraineeDashboardProps {
  language: Language;
  onNavigate: (view: string) => void;
  foodLogs: FoodLogItem[];
  clients: Client[];
  onUploadPhoto: (clientId: string, fileUrl: string) => void;
}

export default function TraineeDashboard({
  language,
  onNavigate,
  foodLogs,
  clients,
  onUploadPhoto
}: TraineeDashboardProps) {
  const isBilingual = language === "BM";
  const t = translations[language];

  // Default Trainee is Ahmad
  const [streak, setStreak] = useState(12);
  const [weight, setWeight] = useState(78.4);
  const [lossAmount, setLossAmount] = useState("-1.2kg");
  const [isLoggedToday, setIsLoggedToday] = useState(false);
  const [isMessageOpen, setIsMessageOpen] = useState(false);
  
  // Simulated chat list with Coach Rizal
  const [chatMessages, setChatMessages] = useState([
    { sender: "coach", text: "Selamat pagi, Ahmad! Ready for Leg Day today?" },
    { sender: "client", text: "Morning coach! Ready but my lower back is feeling slightly tight." },
    { sender: "coach", text: "Good info. I've adjusted your suggestions. Don't push heavy, stick to incline angles today." },
  ]);
  const [newMsg, setNewMsg] = useState("");

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMsg.trim()) return;

    setChatMessages(prev => [...prev, { sender: "client", text: newMsg }]);
    setNewMsg("");

    // Quick delayed coach response
    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        { sender: "coach", text: "Got it! Log the sets and we will look at progress tomorrow." }
      ]);
    }, 1200);
  };

  // Calculate current logs dynamically
  const consumedCalories = foodLogs.reduce((acc, f) => acc + f.calories, 0);
  const maxCalories = 2100;
  const caloriesLeft = Math.max(maxCalories - consumedCalories, 0);
  const pctCalories = Math.min((consumedCalories / maxCalories) * 100, 100);

  const handleWorkoutLog = () => {
    setIsLoggedToday(true);
    setStreak(prev => prev + 1);
    alert(
      isBilingual 
        ? "Syabas! Sesi 'Leg Day' anda telah berjaya direkodkan. Streak anda bertambah!" 
        : "Hooray! Leg Day workout logged successfully. Your daily streak has increased!"
    );
  };

  return (
    <div className="space-y-stack-lg max-w-4xl mx-auto pb-12 px-1">
      {/* Welcome Header */}
      <section className="space-y-1">
        <h2 className="font-headline-lg-mobile text-on-surface">
          {isBilingual ? "Hello, Ahmad!" : "Hello, Ahmad!"}
        </h2>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-on-surface-variant font-medium text-sm flex items-center gap-1.5"
        >
          <Flame size={15} className="text-tertiary fill-tertiary-container animate-pulse" />
          {isBilingual 
            ? `Anda berada dalam streak 12 hari. Teruskan usaha!` 
            : `You're on a ${streak}-day streak. Keep it up!`}
        </motion.p>
      </section>

      {/* Main Bento Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Main Focus: Today's Workout */}
        <div className="md:col-span-8 group relative overflow-hidden rounded-2xl bg-white border border-outline-variant/30 shadow-sm flex flex-col justify-between">
          <div className="relative h-48 w-full overflow-hidden">
            <img 
              alt="Leg Day Workout Profile" 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDumDmIyqO3EW-IPJEfUqL79f2rZznqY94psC1WakzqAFlgsLhQPWSwxZkMdzQJ4lN7EN2-sJ3WuWSwYCObJWeJepISPudXVThR1T0s37CaSnP_isWPYDY0TsqaWtoNSBQR_QsemWAH7nRhr2oyHXsrDqqkWCCXwbptXXDEo74ElXAT4-LZVVuddtDmWuI0NPqPoRhWmvHWkdZ1otFJqkc4_plgEkkPVGV2cWttVEKpxSwOG0TGRwnLiLCGc22LSxJ-lsp7lEiUMgI"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
            
            <div className="absolute bottom-4 left-4">
              <span className="inline-block bg-primary-container text-on-primary-container text-[11px] font-extrabold px-2.5 py-0.5 rounded-full mb-1.5 uppercase tracking-wider">
                Today's Focus
              </span>
              <h3 className="font-headline-md text-white font-extrabold">Hypertrophy: Leg Day</h3>
            </div>
          </div>

          <div className="p-5 flex flex-col justify-between flex-grow">
            <div className="flex justify-between items-start mb-4">
              <div className="space-y-1">
                <p className="text-on-surface-variant font-bold text-xs flex items-center gap-1.5">
                  <Clock size={14} className="text-primary" />
                  65 Minutes • 8 Exercises
                </p>
              </div>
              <div className="text-right">
                <p className="text-tertiary font-bold tracking-wide text-xs">Target: 450 kcal</p>
              </div>
            </div>

            <button 
              onClick={handleWorkoutLog}
              disabled={isLoggedToday}
              className={`w-full py-3.5 rounded-xl font-extrabold text-sm active:scale-95 transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer ${
                isLoggedToday 
                  ? "bg-green-100 text-green-800 border border-green-200" 
                  : "bg-primary text-white hover:bg-surface-tint shadow-md shadow-primary/10"
              }`}
            >
              {isLoggedToday ? <CheckCircle size={16} /> : <Play size={16} fill="white" />}
              {isLoggedToday 
                ? (isBilingual ? "Sudah Di-Log Hari Ini" : "Logged Today") 
                : (isBilingual ? "Log Makanan & Workout" : "Log Workout")}
            </button>
          </div>
        </div>

        {/* Side Progress Column: Streak & Weight Sparkline */}
        <div className="md:col-span-4 space-y-gutter">
          
          {/* Streak Card */}
          <div className="bg-white rounded-2xl p-5 border border-outline-variant/30 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-center mb-1.5">
              <span className="font-label-lg font-bold text-on-surface-variant uppercase tracking-wider text-[10px]">{t.streak}</span>
              <Flame size={18} className="text-tertiary fill-tertiary-container animate-bounce" />
            </div>
            
            <div className="flex items-baseline gap-1">
              <span className="font-headline-lg text-4xl text-on-surface">{streak}</span>
              <span className="text-on-surface-variant font-bold text-xs">{t.days}</span>
            </div>

            {/* Simulated bar segments */}
            <div className="mt-4 flex gap-1">
              {Array.from({ length: 7 }).map((_, idx) => (
                <div 
                  key={idx} 
                  className={`h-1 flex-1 rounded-full ${
                    idx < 5 ? "bg-primary" : "bg-outline-variant/30"
                  }`}
                ></div>
              ))}
            </div>
          </div>

          {/* Weight Sparkline Card */}
          <div className="bg-white rounded-2xl p-5 border border-outline-variant/30 shadow-sm">
            <div className="flex justify-between items-center mb-1.5">
              <span className="font-label-lg font-bold text-on-surface-variant uppercase tracking-wider text-[10px]">{t.weightTrend}</span>
              <span className="text-primary font-bold text-xs flex items-center gap-0.5">
                <TrendingDown size={14} /> {lossAmount}
              </span>
            </div>

            <div className="flex items-baseline gap-1">
              <span className="font-headline-md text-on-surface text-2xl font-bold">{weight}</span>
              <span className="text-on-surface-variant font-semibold text-xs">kg</span>
            </div>

            <div className="mt-4 h-11 w-full relative">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40">
                <path 
                  className="sparkline-svg" 
                  d="M0,35 L20,32 L40,34 L60,28 L80,22 L100,18" 
                  fill="none" 
                  stroke="#006877" 
                  strokeWidth="2.5"
                ></path>
                <circle cx="100" cy="18" fill="#006877" r="3.5"></circle>
              </svg>
            </div>
          </div>

        </div>
      </div>

      {/* Middle Grid: Nutrition and Smart Tip */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        
        {/* Dynamic Client Nutrition summary */}
        <div className="md:col-span-6 bg-white rounded-2xl p-5 border border-outline-variant/30 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-headline-sm text-base text-on-surface">{t.nutritionLog}</h4>
            <Utensils size={16} className="text-outline" />
          </div>

          <div className="flex items-center gap-6">
            <div className="relative w-24 h-24 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle className="text-surface-container-high" cx="48" cy="48" fill="transparent" r="38" stroke="currentColor" strokeWidth="7"></circle>
                <circle 
                  className="text-primary transition-all duration-1000" 
                  cx="48" 
                  cy="48" 
                  fill="transparent" 
                  r="38" 
                  stroke="currentColor" 
                  strokeDasharray="238.6" 
                  strokeDashoffset={238.6 - (238.6 * (consumedCalories / maxCalories))} 
                  strokeWidth="7"
                ></circle>
              </svg>
              <div className="absolute text-center">
                <span className="block font-headline-md text-lg leading-none">{caloriesLeft.toLocaleString()}</span>
                <span className="text-[9px] font-extrabold text-on-surface-variant uppercase tracking-widest">{t.left}</span>
              </div>
            </div>

            <div className="flex-grow space-y-3 font-semibold text-xs">
              <div className="flex justify-between items-end">
                <span className="text-on-surface-variant">{t.protein}</span>
                <span className="text-on-surface">120g / 180g</span>
              </div>
              <div className="h-2 w-full rounded-full bg-surface-container-high overflow-hidden">
                <div className="h-full bg-primary" style={{ width: "66%" }}></div>
              </div>

              <div className="flex justify-between items-end">
                <span className="text-on-surface-variant">{t.carbs}</span>
                <span className="text-on-surface">150g / 220g</span>
              </div>
              <div className="h-2 w-full rounded-full bg-surface-container-high overflow-hidden">
                <div className="h-full bg-secondary" style={{ width: "68%" }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Tip of the Day */}
        <div className="md:col-span-6 bg-secondary-container rounded-2xl p-5 border border-transparent shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="absolute -right-4 -bottom-4 opacity-10 rotate-12 text-secondary">
            <Lightbulb size={120} />
          </div>

          <div className="relative z-10 space-y-2">
            <div className="flex items-center gap-1.5 text-on-secondary-container">
              <Sparkles size={16} fill="currentColor" />
              <span className="font-label-lg font-extrabold uppercase tracking-wide text-[10px]">{t.aiTipOfTheDay}</span>
            </div>
            
            <p className="font-headline-sm text-sm text-on-secondary-container leading-relaxed font-semibold pr-4">
              "Pre-workout caffeine can increase focus by 15%, but try to limit it 6 hours before sleep for optimal recovery."
            </p>
          </div>

          <button 
            onClick={() => alert("Learn and read dynamic sport science tips inside the messages panel!")}
            className="text-on-secondary-container text-xs font-bold border-b border-on-secondary-container flex items-center gap-1 w-max mt-4 hover:opacity-80 pb-0.5 cursor-pointer"
          >
            {t.learnMore} <ArrowRight size={13} />
          </button>
        </div>

      </div>

      {/* Quick Actions Footer Section */}
      <div className="space-y-3 pt-4">
        <h4 className="font-label-lg text-on-surface-variant uppercase tracking-wider text-[10px] font-bold">{t.quickActions}</h4>
        
        <div className="grid grid-cols-3 gap-3">
          <button 
            onClick={() => {
              const fileInput = document.createElement("input");
              fileInput.type = "file";
              fileInput.accept = "image/*";
              fileInput.onchange = (e: any) => {
                if (e.target.files && e.target.files[0]) {
                  const url = URL.createObjectURL(e.target.files[0]);
                  onUploadPhoto("sarah-tan", url); // Mock upload for Ahmad
                  alert("Progress photo captured successfully!");
                }
              };
              fileInput.click();
            }}
            className="bg-white p-4 rounded-xl border border-outline-variant/30 shadow-sm hover:shadow-md hover:border-primary/20 transition-all text-center flex flex-col items-center gap-2 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
              <Camera size={18} />
            </div>
            <span className="font-label-md text-xs font-extrabold text-on-surface">{t.uploadPhoto}</span>
          </button>

          <button 
            onClick={() => onNavigate("nutrition")}
            className="bg-white p-4 rounded-xl border border-outline-variant/30 shadow-sm hover:shadow-md hover:border-primary/20 transition-all text-center flex flex-col items-center gap-2 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-tertiary-container/20 flex items-center justify-center text-tertiary group-hover:scale-105 transition-transform">
              <Utensils size={18} />
            </div>
            <span className="font-label-md text-xs font-extrabold text-on-surface">{t.logMeal}</span>
          </button>

          <button 
            onClick={() => setIsMessageOpen(true)}
            className="bg-white p-4 rounded-xl border border-outline-variant/30 shadow-sm hover:shadow-md hover:border-primary/20 transition-all text-center flex flex-col items-center gap-2 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-secondary-container/30 flex items-center justify-center text-secondary group-hover:scale-105 transition-transform">
              <MessageSquare size={18} />
            </div>
            <span className="font-label-md text-xs font-extrabold text-on-surface">{isBilingual ? "Hubungi Coach" : "Message Coach"}</span>
          </button>
        </div>
      </div>

      {/* CHAT MODAL: Message Coach */}
      {isMessageOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white max-w-md w-full rounded-2xl shadow-xl flex flex-col h-[500px] relative border border-outline-variant/30 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-primary text-white p-4 flex justify-between items-center shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold">CR</div>
                <div>
                  <h4 className="font-label-lg font-bold">Coach Rizal</h4>
                  <span className="text-[10px] bg-white/20 text-white px-1.5 py-0.2 rounded uppercase">Online</span>
                </div>
              </div>
              <button onClick={() => setIsMessageOpen(false)} className="p-1 rounded-full hover:bg-white/10 text-white">
                <X size={20} />
              </button>
            </div>

            {/* Messages body */}
            <div className="flex-grow overflow-y-auto p-4 space-y-3 bg-surface-container-lowest">
              {chatMessages.map((msg, idx) => {
                const isCoach = msg.sender === "coach";
                return (
                  <div key={idx} className={`flex ${isCoach ? "justify-start" : "justify-end"}`}>
                    <div className={`p-3 max-w-[80%] rounded-2xl text-xs font-semibold leading-relaxed shadow-sm ${
                      isCoach 
                        ? "bg-surface-container text-on-surface rounded-tl-none border border-outline-variant/10" 
                        : "bg-primary text-white rounded-tr-none"
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Message input */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-outline-variant bg-surface-container-lowest flex gap-2">
              <input 
                type="text" 
                placeholder="Type messages to Coach..."
                value={newMsg}
                onChange={(e) => setNewMsg(e.target.value)}
                className="flex-grow px-3 py-2 rounded-xl text-xs font-medium border border-outline-variant bg-surface-container focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button type="submit" className="p-2 bg-primary text-white rounded-xl hover:bg-surface-tint">
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
