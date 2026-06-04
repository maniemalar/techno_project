import React, { useState } from "react";
import { Language, translations, FoodLogItem } from "../types";
import { initialFoodLogs } from "../data";
import { 
  Utensils, 
  Trash2, 
  Plus, 
  Sparkles, 
  MessageCircle, 
  Send, 
  X,
  AlertCircle
} from "lucide-react";
import { motion } from "motion/react";

interface NutritionProps {
  language: Language;
  foodLogs: FoodLogItem[];
  onAddFood: (item: FoodLogItem) => void;
  onDeleteFood: (id: string) => void;
}

export default function NutritionTracker({
  language,
  foodLogs,
  onAddFood,
  onDeleteFood
}: NutritionProps) {
  const isBilingual = language === "BM";
  const t = translations[language];

  // Log Meal modal state
  const [isLogMealOpen, setIsLogMealOpen] = useState(false);
  const [newMealName, setNewMealName] = useState("");
  const [newMealCal, setNewMealCal] = useState("");
  const [newMealType, setNewMealType] = useState<any>("Breakfast");

  // Calorie & macro targets
  const targetCalories = 2100;
  const loggedCalories = foodLogs.reduce((acc, current) => acc + current.calories, 0);
  const remainingCalories = Math.max(targetCalories - loggedCalories, 0);

  // Targets
  const targetProtein = 150;
  const currentProtein = 95; // default fallback / dynamic logic template

  const targetCarbs = 220;
  const currentCarbs = 140;

  const targetFats = 70;
  const currentFats = 42;

  const handleLogMealSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMealName || !newMealCal) return;

    // Use a pre-filled matching mock image for local food categories if found
    let mockImg = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=150&q=80";
    if (newMealName.toLowerCase().includes("lemak")) {
      mockImg = "https://lh3.googleusercontent.com/aida-public/AB6AXuBNpAsdn7nuTJCJgCZ6bzuQWPAMfLFcHb5kfvT_c9-ftLy6F8G0_juKgl54NXEl6faPFTEdOKOUFaVrVd7vtTnEz4yt7tijWQiWCMlJMkIkuEC_ibBB5uy9YKq8yMJOYsNDM7ab09xLdupscffSTT8tUWrvTDGeoC4S6VKbIYl_6OTsCx9Wt4uN8tzgjX2NxBxLh3I3Ztnj48A7AEisbBSOQ3ZCvo8FuFxFe04enjdfSWnHhoNyjjNJLV5uyBc-p_ZQ2n7VdnwWSlw";
    } else if (newMealName.toLowerCase().includes("tarik")) {
      mockImg = "https://lh3.googleusercontent.com/aida-public/AB6AXuDVByzdzfNNVKO8ApV5UaZm4YGXbrhkcLx0UBWoHwxmdHe2c67tuCUr5IxuQwN_MWB5ZJ3-RH63GiZKNop35zFw-Qn88kell8oy0fKwER-fD151vzSTpA7GoO_7QdzTB9zk-yv2LAp4JA7aN54wUcpNLsG8dvkQf5eQa2GgMc4Yn4TxxABbY2hBf47spK6GhR8thBLwSbgvn7Lrp1Tq-ykdTra5MHCTsTKvGT0tLfyaSvESGqNm-6brRS12ml58VjjgVlfCv_XCXYg";
    } else if (newMealName.toLowerCase().includes("rice")) {
      mockImg = "https://lh3.googleusercontent.com/aida-public/AB6AXuDMImwc8DxVDxLwzo2QI2FsOQrxzSi7ITlbeh2hF0U-4rgSEsHm1TfEaY2AwLBBGbToMsrzB3eHIW8Ty2X282KfDnQfSfJvaHxzEr8f_yXs_AYV-ptJxYO10kIniqq52P9Ps2IoeecchX70Z8sO_Jx78k-8JCQhHwfckei9J9TtBWf0LRxtipBE4SHU6qR6rrQaTqw2YnIIUymiPssHBLy3lfY3Fh-4TwAgmmLM5i8t8LTQyLz-pa3JbG1hn7hjdgmFwjTI71-M4-g";
    } else if (newMealName.toLowerCase().includes("canai")) {
      mockImg = "https://lh3.googleusercontent.com/aida-public/AB6AXuCc7cvrt-WynwKWIqbF4PGUPeUuUUC7StbvfxsmRj_OV1yt-JtcQCZeMehuO5j7sGNb5q9qtcmr1UOEhf7dNQDmJ0lQKksikkdbyus500dUV-5x0DcDv2joa1AJJPtxC04ErSwpqBlDBkJ84zH5uabhP9ZXgf3ttj3UJXOyC9-3j9rUDg2xRszRZJaf80N-ziCv14pMKu3s6mDXCawrq54hyPoD9YSkomSa21G65b4YCQ1eNJ2LKF_Upc_pqNlHeudS7N3qjVXzick";
    }

    const newItem: FoodLogItem = {
      id: `food-${Date.now()}`,
      name: newMealName,
      calories: parseFloat(newMealCal),
      mealType: newMealType,
      time: "Just Now",
      imageUrl: mockImg,
    };

    onAddFood(newItem);
    setIsLogMealOpen(false);

    // Reset Form
    setNewMealName("");
    setNewMealCal("");
  };

  return (
    <div className="space-y-stack-lg max-w-4xl mx-auto pb-12 px-1">
      {/* Daily Macro Summary Bento Header */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {/* Main Calorie Progress Card */}
        <div className="md:col-span-2 bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/30 shadow-sm flex items-center justify-between">
          <div className="space-y-1.5">
            <p className="font-label-lg text-on-surface-variant font-bold text-xs uppercase tracking-wider">
              {t.dailyCalories}
            </p>
            <h2 className="font-headline-lg-mobile text-3xl text-primary font-extrabold flex items-baseline gap-1.5">
              {loggedCalories.toLocaleString()}{" "}
              <span className="text-body-sm text-on-surface-variant font-medium text-xs">
                / {targetCalories} kcal
              </span>
            </h2>
            <p className="text-body-sm text-on-surface-variant italic font-semibold text-xs mt-1">
              🎉 {remainingCalories} kcal {t.caloriesRemaining}
            </p>
          </div>

          <div className="relative w-24 h-24">
            <svg className="w-full h-full transform -rotate-90">
              <circle className="text-surface-container-high" cx="48" cy="48" fill="transparent" r="38" stroke="currentColor" strokeWidth="8"></circle>
              <circle 
                className="text-primary progress-ring-circle" 
                cx="48" 
                cy="48" 
                fill="transparent" 
                r="38" 
                stroke="currentColor" 
                strokeDasharray="238.6" 
                strokeDashoffset={Math.max(238.6 - (238.6 * (loggedCalories / targetCalories)), 0)} 
                strokeWidth="8"
              ></circle>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-primary">
              <Utensils size={28} />
            </div>
          </div>
        </div>

        {/* AI Suggestion Card */}
        <div 
          onClick={() => alert(`Reviewing nutrition: Ayam Penyet skinned contains high amino-acid profiles perfect for your Leg Day recovery!`)}
          className="bg-primary-container text-on-primary-container rounded-2xl p-6 shadow-sm hover:scale-102 transition-transform cursor-pointer flex flex-col justify-between"
        >
          <div className="flex justify-between items-start">
            <p className="font-label-lg text-[10px] font-extrabold uppercase tracking-widest text-[#004752] opacity-90">
              {t.aiMealSuggestion}
            </p>
            <Sparkles size={18} fill="#004752" className="text-[#004752] animate-pulse" />
          </div>
          <div className="mt-4">
            <h3 className="font-headline-sm text-base font-extrabold text-[#001f25]">Ayam Penyet (Skinless)</h3>
            <p className="text-xs text-[#004752] font-semibold opacity-90 leading-relaxed mt-1">
              Low-carb alternative localized to KL food stores. Great post-leg pump.
            </p>
          </div>
        </div>
      </section>

      {/* Macro Triple Grid */}
      <section className="grid grid-cols-3 gap-gutter">
        {/* Protein Progress */}
        <div className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/20 shadow-xs flex flex-col items-center text-center">
          <p className="font-label-md font-extrabold text-[#004752] text-[10px] uppercase mb-3">{t.protein}</p>
          <div className="w-14 h-14 mb-3 relative flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90 absolute">
              <circle className="text-surface-container" cx="28" cy="28" fill="transparent" r="23" stroke="currentColor" strokeWidth="4"></circle>
              <circle 
                className="text-[#00bdd6]" 
                cx="28" 
                cy="28" 
                fill="transparent" 
                r="23" 
                stroke="currentColor" 
                strokeDasharray="144.4" 
                strokeDashoffset={144.4 - (144.4 * (currentProtein / targetProtein))} 
                strokeWidth="4"
              ></circle>
            </svg>
            <span className="text-xs font-bold text-on-surface">63%</span>
          </div>
          <p className="font-headline-sm text-sm font-extrabold text-primary">{currentProtein}g</p>
          <p className="text-[10px] text-outline-variant font-extrabold uppercase mt-0.5">of {targetProtein}g</p>
        </div>

        {/* Carbs Progress */}
        <div className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/20 shadow-xs flex flex-col items-center text-center">
          <p className="font-label-md font-extrabold text-tertiary text-[10px] uppercase mb-3">{t.carbs}</p>
          <div className="w-14 h-14 mb-3 relative flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90 absolute">
              <circle className="text-surface-container" cx="28" cy="28" fill="transparent" r="23" stroke="currentColor" strokeWidth="4"></circle>
              <circle 
                className="text-tertiary-container" 
                cx="28" 
                cy="28" 
                fill="transparent" 
                r="23" 
                stroke="currentColor" 
                strokeDasharray="144.4" 
                strokeDashoffset={144.4 - (144.4 * (currentCarbs / targetCarbs))} 
                strokeWidth="4"
              ></circle>
            </svg>
            <span className="text-xs font-bold text-on-surface">64%</span>
          </div>
          <p className="font-headline-sm text-sm font-extrabold text-tertiary">{currentCarbs}g</p>
          <p className="text-[10px] text-outline-variant font-extrabold uppercase mt-0.5">of {targetCarbs}g</p>
        </div>

        {/* Fats Progress */}
        <div className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/20 shadow-xs flex flex-col items-center text-center">
          <p className="font-label-md font-extrabold text-secondary text-[10px] uppercase mb-3">{t.fats}</p>
          <div className="w-14 h-14 mb-3 relative flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90 absolute">
              <circle className="text-surface-container" cx="28" cy="28" fill="transparent" r="23" stroke="currentColor" strokeWidth="4"></circle>
              <circle 
                className="text-secondary" 
                cx="28" 
                cy="28" 
                fill="transparent" 
                r="23" 
                stroke="currentColor" 
                strokeDasharray="144.4" 
                strokeDashoffset={144.4 - (144.4 * (currentFats / targetFats))} 
                strokeWidth="4"
              ></circle>
            </svg>
            <span className="text-xs font-bold text-on-surface">60%</span>
          </div>
          <p className="font-headline-sm text-sm font-extrabold text-secondary">{currentFats}g</p>
          <p className="text-[10px] text-outline-variant font-extrabold uppercase mt-0.5">of {targetFats}g</p>
        </div>
      </section>

      {/* Food Log Section */}
      <section className="space-y-4">
        <div className="flex justify-between items-end px-1">
          <div>
            <h3 className="font-headline-sm text-base text-on-surface">{t.todaysFoodLog}</h3>
            <p className="text-xs text-on-surface-variant font-semibold mt-1">Wednesday, 24 May</p>
          </div>
          <button 
            onClick={() => setIsLogMealOpen(true)}
            className="bg-primary text-white font-bold px-4 py-2.5 rounded-full flex items-center gap-1.5 shadow-sm active:scale-95 transition-transform text-xs cursor-pointer"
          >
            <Plus size={15} />
            {t.logMeal}
          </button>
        </div>

        {/* Food Item Cards list */}
        <div className="space-y-3">
          {foodLogs.map((item) => (
            <div 
              key={item.id}
              className="bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant/15 hover:border-outline-variant/50 shadow-xs flex items-center gap-4 group transition-colors justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-surface-container overflow-hidden shrink-0 border border-outline-variant/10 shadow-xs">
                  <img 
                    src={item.imageUrl} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <h4 className="font-headline-sm text-sm font-extrabold text-on-surface">{item.name}</h4>
                    <span className="text-xs text-primary font-extrabold">{item.calories} kcal</span>
                  </div>
                  <p className="text-xs text-on-surface-variant font-bold mt-1">
                    {item.mealType} • {item.time}
                  </p>
                  
                  {item.tags && item.tags.length > 0 && (
                    <div className="flex gap-1.5 mt-2">
                      {item.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 rounded-md bg-primary-container/10 text-primary-container text-[9px] font-extrabold uppercase tracking-wide">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <button 
                onClick={() => onDeleteFood(item.id)}
                className="p-2 text-outline-variant hover:text-error hover:bg-error-container/25 rounded-lg transition-colors cursor-pointer"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}

          {foodLogs.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl border-2 border-dashed border-outline-variant/30 text-xs italic text-outline font-medium">
              No meals logged today. Use "Log Meal" button above to add entries.
            </div>
          )}
        </div>
      </section>

      {/* Trainer Feedback Banner Section */}
      <section className="bg-secondary-container/10 rounded-2xl p-6 border-2 border-dashed border-secondary/35 relative overflow-hidden">
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center">
              <MessageCircle size={20} />
            </div>
            <div>
              <h3 className="font-headline-sm text-sm font-extrabold text-on-secondary-container">{t.trainersCorner}</h3>
              <p className="text-xs text-on-secondary-container-variant font-semibold">
                {t.connectedWith} Coach Firdaus
              </p>
            </div>
          </div>

          <div className="bg-white/75 p-4 rounded-xl text-on-secondary-container italic text-sm font-semibold shadow-xs border border-secondary/10">
            "Looking good on the protein intake today! Try to swap the afternoon Roti Canai for a piece of fruit tomorrow to stay within your calorie goal."
          </div>

          <button 
            onClick={() => {
              const feedback = prompt(
                isBilingual ? "Taip maklum balas untuk Coach:" : "Type question back to Coach:", 
                ""
              );
              if (feedback) alert(isBilingual ? "Mesej dihantar kepada Coach Firdaus!" : "Feedback forwarded back to Coach Firdaus!");
            }}
            className="w-full bg-secondary text-white font-extrabold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-on-secondary-variant shadow-sm active:scale-95 transition-transform text-xs cursor-pointer"
          >
            <Send size={13} />
            {t.sendFeedback}
          </button>
        </div>
      </section>

      {/* MODAL: Log Meal Entry */}
      {isLogMealOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white max-w-sm w-full rounded-2xl shadow-xl p-6 relative border border-outline-variant/30"
          >
            <button 
              onClick={() => setIsLogMealOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-surface-container-high text-on-surface"
            >
              <X size={20} />
            </button>

            <h3 className="font-headline-sm text-primary mb-4 flex items-center gap-2">
              <Utensils /> {t.addMealTitle}
            </h3>

            <form onSubmit={handleLogMealSubmit} className="space-y-4 text-xs font-bold text-on-surface-variant">
              <div>
                <label className="block text-[11px] mb-1">{t.foodNameLabel} *</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Nasi Lemak, Chicken Breast"
                  value={newMealName}
                  onChange={(e) => setNewMealName(e.target.value)}
                  className="w-full px-3 py-2 border border-outline-variant rounded-xl focus:ring-1 focus:ring-primary focus:outline-none text-sm font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] mb-1">{t.caloriesLabel} *</label>
                  <input 
                    type="number" 
                    required
                    placeholder="e.g. 350"
                    value={newMealCal}
                    onChange={(e) => setNewMealCal(e.target.value)}
                    className="w-full px-3 py-2 border border-outline-variant rounded-xl focus:ring-1 focus:ring-primary focus:outline-none text-sm font-semibold select-auto"
                  />
                </div>

                <div>
                  <label className="block text-[11px] mb-1">{t.mealTypeLabel}</label>
                  <select 
                    value={newMealType}
                    onChange={(e: any) => setNewMealType(e.target.value)}
                    className="w-full px-3 py-2 border border-outline-variant rounded-xl focus:ring-1 focus:ring-primary focus:outline-none text-sm font-semibold"
                  >
                    <option value="Breakfast">Breakfast</option>
                    <option value="Morning Tea">Morning Tea</option>
                    <option value="Lunch">Lunch</option>
                    <option value="Afternoon Snack">Afternoon Snack</option>
                    <option value="Dinner">Dinner</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 justify-end pt-3 border-t border-outline-variant/30">
                <button 
                  type="button" 
                  onClick={() => setIsLogMealOpen(false)}
                  className="px-4 py-2 rounded-lg text-sm font-semibold hover:bg-surface-container-high text-on-surface-variant"
                >
                  {t.cancel}
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2 rounded-lg text-sm font-bold bg-primary text-white hover:bg-surface-tint shadow-md"
                >
                  {t.addFoodButton}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
