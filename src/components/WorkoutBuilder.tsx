import React, { useState } from "react";
import { Client, Exercise, AISuggestion, Language, translations } from "../types";
import { staticAISuggestions } from "../data";
import { 
  GripVertical, 
  Trash2, 
  Plus, 
  Sparkles, 
  Save, 
  Check, 
  PenTool, 
  Maximize2, 
  Clock, 
  X,
  PlusCircle,
  HelpCircle
} from "lucide-react";
import { motion } from "motion/react";

interface WorkoutBuilderProps {
  language: Language;
  selectedClient?: Client;
  onPlanFinished: () => void;
}

export default function WorkoutBuilder({
  language,
  selectedClient,
  onPlanFinished
}: WorkoutBuilderProps) {
  const isBilingual = language === "BM";
  const t = translations[language];

  // Default client fallback is Amirul Hakim
  const [activeClient, setActiveClient] = useState<Client>({
    id: "amirul-hakim",
    name: "Amirul Hakim",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0ydgwz94A4fXMK92GNo8DbpHlEx6QFgDT0XNQK04YlGT-dstYghRT2YfVQpefQxZyiC3NRtsGJkGzSQtGplE62B_idwtY2ycYHxucHsGyjG0yc7xndVmbXRGPt93uVhemUKfynVlhzPORm9qBmgxqjCjsfeC7ANKLzl6WF-TVyw3JN_NQypFcHpKLoAM9qtUbcqMTrz35KLqOxYkYjIR3hvevCxBs3xpZcvYbxSKhw6ieiJKpPYnx_lAAjDtcz_HiSC6Z6n5G8fk",
    goalEN: "Hypertrophy",
    goalBM: "Hipertrofi (Bina Otot)",
    targetWeight: 82,
    currentWeight: 76.5,
    progressPercentage: 62,
    nextSessionEN: "Tomorrow 10AM",
    nextSessionBM: "Esok 10PAGI",
    level: "Intermediate",
    limitationsEN: "Lower Back Strain",
    limitationsBM: "Sakit Saraf Lutut / Sendi Belakang Bawah",
    weightHistory: [],
    photos: [],
    notes: [],
  });

  const [workoutName, setWorkoutName] = useState("Hypertrophy Phase 1: Upper A");
  const [duration, setDuration] = useState(60);
  const [coachingNotes, setCoachingNotes] = useState(
    "Keep shoulder blades retracted throughout the bench press. Avoid arching back."
  );

  // Exercise Canvas active list
  const [exercises, setExercises] = useState<Exercise[]>([
    {
      id: "ex-1",
      name: "Bench Press (Dumbbell)",
      category: "Chest / Primary",
      sets: 4,
      reps: "8-12",
      rest: "90s",
    },
    {
      id: "ex-2",
      name: "Lat Pulldown (Neutral)",
      category: "Back / Primary",
      sets: 3,
      reps: "12",
      rest: "60s",
    },
  ]);

  // Modals state
  const [isAddExerciseOpen, setIsAddExerciseOpen] = useState(false);
  const [newExName, setNewExName] = useState("");
  const [newExCategory, setNewExCategory] = useState("Arms / Triceps");
  const [newExSets, setNewExSets] = useState(3);
  const [newExReps, setNewExReps] = useState("10-12");
  const [newExRest, setNewExRest] = useState("60s");

  const [aiSuggestions, setAiSuggestions] = useState<AISuggestion[]>(staticAISuggestions);

  const handleDeleteExercise = (id: string) => {
    setExercises(prev => prev.filter(e => e.id !== id));
  };

  const handleUpdateExerciseField = (id: string, field: "sets" | "reps" | "rest", value: any) => {
    setExercises(prev => prev.map(ex => {
      if (ex.id === id) {
        return { ...ex, [field]: value };
      }
      return ex;
    }));
  };

  const handleAddExerciseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExName) return;

    const newEx: Exercise = {
      id: `ex-${Date.now()}`,
      name: newExName,
      category: newExCategory,
      sets: newExSets,
      reps: newExReps,
      rest: newExRest,
    };

    setExercises(prev => [...prev, newEx]);
    setIsAddExerciseOpen(false);
    setNewExName("");
  };

  // Click AI Suggestions Approve to auto populate
  const handleApproveSuggestion = (sug: AISuggestion) => {
    let preset: Exercise[] = [];
    if (sug.type === "Power") {
      setWorkoutName("Hypertrophy Phase 1: Upper A (AI Optimized)");
      preset = [
        {
          id: "ex-a1",
          name: "Incline Bench Press (Barbell)",
          category: "Chest / Primary",
          sets: 4,
          reps: "6-8",
          rest: "120s",
        },
        {
          id: "ex-a2",
          name: "Weighted Chest Dips",
          category: "Triceps / Accessory",
          sets: 3,
          reps: "8-10",
          rest: "90s",
        },
        {
          id: "ex-a3",
          name: "Pullups (Wide Grip)",
          category: "Back / Lats",
          sets: 4,
          reps: "Max-Reps",
          rest: "120s",
        },
        {
          id: "ex-a4",
          name: "Seated Cable Rows",
          category: "Back / Upper",
          sets: 3,
          reps: "12",
          rest: "90s",
        }
      ];
      setCoachingNotes(
        "AI matches this push-pull scheme perfectly. Back friendly without axial loading on lumbar discs. Focus on peak retraction."
      );
    } else {
      setWorkoutName("Recovery Flow: Spine Mobility");
      preset = [
        {
          id: "ex-r1",
          name: "Cat-Cow Stretch",
          category: "Spinal Mobility",
          sets: 3,
          reps: "10 breathe cycles",
          rest: "30s",
        },
        {
          id: "ex-r2",
          name: "Bird-Dog Extensions",
          category: "Core Stability",
          sets: 3,
          reps: "10 per side",
          rest: "45s",
        },
        {
          id: "ex-r3",
          name: "Kneeling Thoracic Rotations",
          category: "T-Spine Opener",
          sets: 2,
          reps: "8 per side",
          rest: "30s",
        }
      ];
      setCoachingNotes("Keep intensity at 3/10. Focus purely on deep breathing and low back de-compression.");
    }

    setExercises(preset);
    alert(
      isBilingual 
        ? `Saranan AI "${sug.titleBM}" telah dijana ke dalam latihan!` 
        : `AI template "${sug.titleEN}" approved, workout canvas populated!`
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter max-w-[1440px] mx-auto pb-12 px-1">
      {/* Left Column: Amirul's Context & AI suggestions */}
      <aside className="lg:col-span-4 flex flex-col gap-6">
        
        {/* Client context card */}
        <section className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 shadow-sm">
          <div className="flex items-center gap-4 mb-5">
            <img 
              src={activeClient.avatar} 
              alt={activeClient.name} 
              className="w-16 h-16 rounded-full object-cover border-2 border-primary-container shadow-sm"
              referrerPolicy="no-referrer"
            />
            <div>
              <h2 className="font-headline-sm text-lg text-on-surface">{activeClient.name}</h2>
              <span className="inline-flex items-center px-2.5 py-0.5 mt-1.5 rounded-full text-xs font-bold bg-secondary-container text-on-secondary-container">
                {activeClient.level}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs text-on-surface-variant font-medium">
            <div className="p-3 bg-surface-container rounded-xl border border-outline-variant/10">
              <p className="text-outline uppercase text-[9px] font-extrabold">{isBilingual ? "Sasaran" : "Goal"}</p>
              <p className="text-on-surface font-extrabold text-sm mt-0.5">
                {isBilingual ? activeClient.goalBM : activeClient.goalEN}
              </p>
            </div>
            <div className="p-3 bg-surface-container rounded-xl border border-outline-variant/10">
              <p className="text-error uppercase text-[9px] font-extrabold">{isBilingual ? "Batasan" : "Limitation"}</p>
              <p className="text-error font-extrabold text-xs mt-0.5 line-clamp-2">
                {isBilingual ? activeClient.limitationsBM : activeClient.limitationsEN}
              </p>
            </div>
          </div>
        </section>

        {/* AI Suggestions panel */}
        <section className="flex-1 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="font-headline-sm text-base text-on-surface flex items-center gap-2">
              <Sparkles className="text-primary" size={18} fill="currentColor" />
              {isBilingual ? "Cadangan Kecerdasan AI" : "AI Suggestions"}
            </h3>
            <span className="text-xs font-mono text-outline font-extrabold">v2.4 (Optimized)</span>
          </div>

          <div className="space-y-4">
            {aiSuggestions.map(sug => {
              const isPower = sug.type === "Power";
              return (
                <div 
                  key={sug.id}
                  className={`p-5 rounded-2xl border-l-4 shadow-xs bg-surface-container-low transition-all ${
                    isPower ? "border-primary" : "border-tertiary-container"
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-label-lg font-extrabold text-primary">
                      {isBilingual ? sug.titleBM : sug.titleEN}
                    </h4>
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider ${
                      isPower ? "bg-primary-fixed text-on-primary-fixed" : "bg-tertiary-fixed text-on-tertiary-fixed"
                    }`}>
                      {sug.matchScore}
                    </span>
                  </div>

                  <p className="text-xs text-on-surface-variant font-medium leading-relaxed mb-4">
                    {isBilingual ? sug.descriptionBM : sug.descriptionEN}
                  </p>

                  <div className="flex gap-2 text-xs">
                    <button 
                      onClick={() => handleApproveSuggestion(sug)}
                      className="flex-grow py-2 bg-primary text-white font-bold rounded-lg hover:bg-surface-tint active:scale-95 transition-all cursor-pointer text-center"
                    >
                      {isBilingual ? "Luluskan" : "Approve"}
                    </button>
                    <button 
                      onClick={() => {
                        const notes = prompt("Enter additional notes:", sug.descriptionEN);
                        if (notes) {
                          setCoachingNotes(notes);
                        }
                      }}
                      className="p-2 border border-outline-variant text-secondary rounded-lg hover:bg-surface-container-high transition-colors"
                    >
                      <PenTool size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </aside>

      {/* Right Column: Workout Builder Canvas */}
      <main className="lg:col-span-8 flex flex-col gap-6">
        <section className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 shadow-sm min-h-[500px] flex flex-col justify-between">
          
          <div>
            {/* Builder title and controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-outline-variant/20 mb-6">
              <div className="flex-grow">
                <input 
                  type="text" 
                  value={workoutName}
                  onChange={(e) => setWorkoutName(e.target.value)}
                  placeholder={isBilingual ? "Nama Latihan" : "Workout Name"}
                  className="font-headline-md text-xl bg-transparent border-none focus:ring-0 p-0 text-on-surface w-full font-bold select-auto outline-none border-b border-dashed border-outline-variant/30 pb-1"
                />
                <div className="flex items-center gap-4 mt-2">
                  <span className="flex items-center gap-1.5 text-xs text-outline font-extrabold">
                    <Clock size={13} /> {duration} Mins
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-outline font-extrabold">
                    🔎 {exercises.length} Exercises
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button 
                  onClick={() => alert(isBilingual ? "Draf workout berjaya disimpan!" : "Workout draft backed up successfully")}
                  className="px-4 py-2 bg-secondary text-white font-label-lg font-bold rounded-full flex items-center gap-1.5 hover:bg-on-secondary-fixed-variant transition-colors text-xs cursor-pointer"
                >
                  <Save size={14} /> {isBilingual ? "Simpan Draf" : "Save Draft"}
                </button>
                <button 
                  onClick={onPlanFinished}
                  className="px-5 py-2 bg-primary text-white font-label-lg font-extrabold rounded-full flex items-center gap-1.5 shadow-md hover:bg-surface-tint active:scale-95 transition-all text-xs cursor-pointer"
                >
                  <Check size={14} /> {isBilingual ? "Selesai Pelan" : "Finish Plan"}
                </button>
              </div>
            </div>

            {/* Exercises Canvas list */}
            <div className="space-y-3">
              {exercises.map((ex, idx) => (
                <div 
                  key={ex.id}
                  className="group flex items-center gap-4 p-4 bg-white border border-outline-variant/50 rounded-xl hover:border-primary-container transition-all"
                >
                  {/* Handle drag handle */}
                  <div className="text-outline-variant group-hover:text-primary transition-colors cursor-grab active:cursor-grabbing">
                    <GripVertical size={16} />
                  </div>
                  
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                    <div className="md:col-span-1">
                      <h5 className="font-label-lg text-sm font-extrabold text-on-surface">{ex.name}</h5>
                      <p className="text-[10px] font-extrabold text-outline uppercase mt-0.5">{ex.category}</p>
                    </div>

                    <div className="flex gap-3 md:col-span-2 text-xs font-bold text-on-surface-variant">
                      <div className="flex-1">
                        <label className="block text-[9px] uppercase font-bold text-outline-variant mb-1">Sets</label>
                        <input 
                          type="number" 
                          value={ex.sets}
                          onChange={(e) => handleUpdateExerciseField(ex.id, "sets", parseInt(e.target.value) || 0)}
                          className="w-full h-9 bg-surface-container-low border-0 rounded-lg text-center font-extrabold focus:outline-none focus:ring-1 focus:ring-primary select-auto"
                        />
                      </div>
                      <div className="flex-grow flex-1">
                        <label className="block text-[9px] uppercase font-bold text-outline-variant mb-1">Reps</label>
                        <input 
                          type="text" 
                          value={ex.reps}
                          onChange={(e) => handleUpdateExerciseField(ex.id, "reps", e.target.value)}
                          className="w-full h-9 bg-surface-container-low border-0 rounded-lg text-center font-extrabold focus:outline-none focus:ring-1 focus:ring-primary select-auto"
                        />
                      </div>
                      <div className="flex-grow flex-1">
                        <label className="block text-[9px] uppercase font-bold text-outline-variant mb-1">Rest</label>
                        <input 
                          type="text" 
                          value={ex.rest}
                          onChange={(e) => handleUpdateExerciseField(ex.id, "rest", e.target.value)}
                          className="w-full h-9 bg-surface-container-low border-0 rounded-lg text-center font-extrabold focus:outline-none focus:ring-1 focus:ring-primary select-auto"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => handleDeleteExercise(ex.id)}
                        className="w-9 h-9 flex items-center justify-center text-outline hover:text-error rounded-lg hover:bg-error-container/20 transition-all cursor-pointer"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {exercises.length === 0 && (
                <div className="text-center py-12 bg-white rounded-xl border-2 border-dashed border-outline-variant/30 font-medium italic text-outline text-xs">
                  Empty workout plan. Click button below to populate or approve suggestions.
                </div>
              )}

              {/* Add Custom Exercise Box trigger */}
              <button 
                onClick={() => setIsAddExerciseOpen(true)}
                className="w-full mt-4 border-2 border-dashed border-outline-variant/40 hover:border-primary rounded-xl p-5 text-outline hover:text-primary hover:bg-primary-container/5 transition-all flex flex-col items-center justify-center gap-2 cursor-pointer"
              >
                <PlusCircle size={28} />
                <span className="font-label-lg font-bold text-sm">{t.addExercise}</span>
              </button>
            </div>
          </div>

          {/* Bottom Coaching Note */}
          <div className="mt-8 pt-5 border-t border-outline-variant/25">
            <label className="block font-label-lg text-on-surface-variant mb-2 text-xs font-bold uppercase tracking-wide">
              {t.coachingNotes}
            </label>
            <textarea 
              value={coachingNotes}
              onChange={(e) => setCoachingNotes(e.target.value)}
              placeholder="e.g. Focus on control on negative portions. Lock core structures."
              rows={3}
              className="w-full bg-surface-container-low border border-transparent focus:border-outline-variant hover:border-outline-variant rounded-xl focus:ring-1 focus:ring-primary text-sm p-4 text-on-surface outline-none font-medium leading-relaxed"
            ></textarea>
          </div>

        </section>
      </main>

      {/* MODAL: Add Custom Exercise */}
      {isAddExerciseOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white max-w-md w-full rounded-2xl shadow-xl p-6 relative border border-outline-variant/30"
          >
            <button 
              onClick={() => setIsAddExerciseOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-surface-container-high text-on-surface"
            >
              <X size={20} />
            </button>

            <h3 className="font-headline-sm text-primary mb-4 flex items-center gap-2">
              <PlusCircle /> {isBilingual ? "Tambah Latihan" : "Add Exercise"}
            </h3>

            <form onSubmit={handleAddExerciseSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-on-surface-variant mb-1">
                  {isBilingual ? "Nama Latihan / Pergerakan" : "Exercise Name"} *
                </label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Squat (Barbell), Leg Press"
                  value={newExName}
                  onChange={(e) => setNewExName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none text-sm font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface-variant mb-1">
                  {isBilingual ? "Otot Sasaran" : "Target Muscle Group"}
                </label>
                <select 
                  value={newExCategory}
                  onChange={(e) => setNewExCategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none text-sm"
                >
                  <option value="Quads / Lower Body">{isBilingual ? "Paha / Badan Bawah" : "Quads / Lower Body"}</option>
                  <option value="Hamstrings / Glutes">{isBilingual ? "Hamstrings & Glutes" : "Hamstrings / Glutes"}</option>
                  <option value="Chest / Push">{isBilingual ? "Dada / Push" : "Chest / Push"}</option>
                  <option value="Back / Lats">{isBilingual ? "Belakang / Pull" : "Back / Lats"}</option>
                  <option value="Shoulders">{isBilingual ? "Bahu" : "Shoulders"}</option>
                  <option value="Arms / Biceps">{isBilingual ? "Lengan / Bicep" : "Arms / Biceps"}</option>
                  <option value="Arms / Triceps">{isBilingual ? "Lengan / Tricep" : "Arms / Triceps"}</option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-2 text-xs font-bold text-on-surface-variant">
                <div>
                  <label className="block text-[9px] uppercase font-bold text-outline-variant mb-1">Sets</label>
                  <input 
                    type="number" 
                    value={newExSets}
                    onChange={(e) => setNewExSets(parseInt(e.target.value) || 3)}
                    className="w-full h-10 bg-surface-container-low border-none rounded-lg text-center font-bold select-auto"
                  />
                </div>
                <div>
                  <label className="block text-[9px] uppercase font-bold text-outline-variant mb-1">Reps</label>
                  <input 
                    type="text" 
                    value={newExReps}
                    onChange={(e) => setNewExReps(e.target.value)}
                    className="w-full h-10 bg-surface-container-low border-none rounded-lg text-center font-bold select-auto"
                  />
                </div>
                <div>
                  <label className="block text-[9px] uppercase font-bold text-outline-variant mb-1">Rest</label>
                  <input 
                    type="text" 
                    value={newExRest}
                    onChange={(e) => setNewExRest(e.target.value)}
                    className="w-full h-10 bg-surface-container-low border-none rounded-lg text-center font-bold select-auto"
                  />
                </div>
              </div>

              <div className="flex gap-3 justify-end pt-3 border-t border-outline-variant/30">
                <button 
                  type="button" 
                  onClick={() => setIsAddExerciseOpen(false)}
                  className="px-4 py-2 rounded-lg text-sm font-semibold hover:bg-surface-container-high text-on-surface-variant"
                >
                  {t.cancel}
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2 rounded-lg text-sm font-bold bg-primary text-white hover:bg-surface-tint shadow-md"
                >
                  {isBilingual ? "Tambah" : "Add"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
