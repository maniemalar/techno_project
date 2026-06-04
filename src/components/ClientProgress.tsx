import React, { useState, useRef } from "react";
import { Client, Language, translations } from "../types";
import { 
  Plus, 
  Sparkles, 
  Trash2, 
  UploadCloud, 
  FileText, 
  User, 
  ChevronRight, 
  Check, 
  Edit, 
  TrendingDown, 
  ArrowUpRight 
} from "lucide-react";
import { motion } from "motion/react";

interface ClientProgressProps {
  language: Language;
  clients: Client[];
  selectedClientId: string;
  onSelectClient: (id: string) => void;
  onAddNote: (clientId: string, textEN: string, textBM: string) => void;
  onUploadPhoto: (clientId: string, fileUrl: string) => void;
  onSendFeedback: (text: string) => void;
  onTriggerAIInsight: (client: Client, callback: (insight: { title: string; desc: string }) => void) => void;
}

export default function ClientProgress({
  language,
  clients,
  selectedClientId,
  onSelectClient,
  onAddNote,
  onUploadPhoto,
  onSendFeedback,
  onTriggerAIInsight
}: ClientProgressProps) {
  const currentClient = clients.find(c => c.id === selectedClientId) || clients[0];
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddNoteOpen, setIsAddNoteOpen] = useState(false);
  const [newNoteText, setNewNoteText] = useState("");
  
  // Custom states for interactive actions
  const [aiInsightTitle, setAiInsightTitle] = useState(
    language === "BM" ? "Kekurangan Protein" : "Protein Deficiency"
  );
  const [aiInsightDesc, setAiInsightDesc] = useState(
    language === "BM" 
      ? "Sarah tidak mencapai sasaran protein harian sebanyak 15% minggu ini. Cadangkan penambahan whey protein selepas sesi hari ini."
      : "Sarah did not reach her daily protein goal of 15% this week. Suggest adding whey protein after today's session."
  );
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  
  // Drag and drop photo upload variables
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);

  const isBilingual = language === "BM";
  const t = translations[language];

  // Filter clients based on search
  const filteredClients = clients.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const fileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    // Convert to mock local url representer
    const mockUrl = URL.createObjectURL(file);
    onUploadPhoto(currentClient.id, mockUrl);
    alert(isBilingual ? "Foto progress berjaya disimpan!" : "Progress photo logged successfully!");
  };

  const handleAddNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    // We can assume a rudimentary translation or store the note directly
    onAddNote(currentClient.id, newNoteText, newNoteText);
    setNewNoteText("");
    setIsAddNoteOpen(false);
  };

  const handleRecalculateAIInsight = () => {
    setIsGeneratingAI(true);
    onTriggerAIInsight(currentClient, (insight) => {
      setAiInsightTitle(insight.title);
      setAiInsightDesc(insight.desc);
      setIsGeneratingAI(false);
    });
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 max-w-[1440px] mx-auto pb-12">
      {/* Left Column: Client List Sidebar */}
      <aside className="w-full lg:w-1/4 flex flex-col gap-4 shrink-0">
        {/* Search */}
        <div className="relative">
          <input 
            type="text" 
            placeholder={isBilingual ? "Cari klien..." : "Search trainee..."}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary text-sm transition-all"
          />
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-xs font-semibold uppercase">
            🔎
          </span>
        </div>

        {/* Client Selector List */}
        <div className="flex flex-col gap-3 max-h-[450px] lg:max-h-[600px] overflow-y-auto hide-scrollbar">
          {filteredClients.map(client => {
            const isActive = client.id === currentClient.id;
            return (
              <button
                key={client.id}
                onClick={() => onSelectClient(client.id)}
                className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                  isActive 
                    ? "bg-primary-container text-on-primary-container shadow-sm border-primary transform scale-[1.01]" 
                    : "bg-surface-container-lowest border-outline-variant hover:border-primary text-on-surface"
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className={`text-[10px] uppercase font-bold tracking-wider ${isActive ? "opacity-80 text-on-primary-container" : "text-outline"}`}>
                      {isBilingual ? client.goalBM : client.goalEN}
                    </span>
                    <h4 className="font-headline-sm text-base font-bold select-none">{client.name}</h4>
                  </div>
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase ${
                    isActive ? "bg-on-primary-container/20 text-on-primary-container" : "bg-secondary-container text-on-secondary-container"
                  }`}>
                    {client.progressPercentage}%
                  </span>
                </div>

                <div className="flex justify-between text-xs mt-3 opacity-90 font-medium">
                  <span>{isBilingual ? "Semasa" : "Current"}: {client.currentWeight}kg</span>
                  <span>{isBilingual ? "Seterusnya" : "Next"}: {isBilingual ? client.nextSessionBM : client.nextSessionEN}</span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-black/10 h-1.5 rounded-full overflow-hidden mt-3">
                  <div 
                    className={`h-full ${isActive ? "bg-white" : "bg-primary"}`} 
                    style={{ width: `${client.progressPercentage}%` }}
                  ></div>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Right Column: Detailed Analytics View */}
      <section className="flex-1 space-y-6">
        {/* Upper Grid (Main weight progress & AI Insight) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Weight Chart Card */}
          <div className="lg:col-span-2 p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="font-headline-md text-primary">{t.weightProgress}</h2>
                <p className="text-body-sm text-outline font-medium">
                  {currentClient.name} - {isBilingual ? "Sasaran" : "Target"}: {currentClient.targetWeight}kg
                </p>
              </div>
              
              <button 
                onClick={handleRecalculateAIInsight}
                title="Recalculate AI insight with Gemini"
                className="p-2 sm:px-3 sm:py-1.5 rounded-lg bg-surface-container-high text-on-surface-variant hover:bg-primary hover:text-white transition-all text-xs font-bold flex items-center gap-1.5"
              >
                <Sparkles size={13} className={isGeneratingAI ? "animate-spin" : ""} />
                {isBilingual ? "Analisis Semula" : "Re-Analyse"}
              </button>
            </div>

            {/* Custom Interactive SVG / Visual CSS Bar Chart */}
            <div className="h-48 w-full flex items-end gap-2 px-2 pb-2 mt-8 relative select-none">
              {currentClient.weightHistory.map((item, idx) => {
                // Calculate height comparison relative to max weight (let's say 85 is max)
                const maxVal = Math.max(...currentClient.weightHistory.map(h => h.weight)) || 85;
                const minVal = Math.min(...currentClient.weightHistory.map(h => h.weight)) || 60;
                const percentage = ((item.weight - (minVal - 5)) / (maxVal - (minVal - 10))) * 100;

                const isLast = idx === currentClient.weightHistory.length - 1;

                return (
                  <div key={item.month} className="flex-1 flex flex-col items-center h-full justify-end relative group">
                    {/* Tooltip on hover */}
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-inverse-surface text-white text-[10px] px-2 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20 shadow-md font-bold whitespace-nowrap">
                      {item.weight}kg
                    </div>

                    <div 
                      className={`w-full rounded-t-lg transition-all relative group-hover:bg-primary-container ${
                        isLast ? "bg-primary" : "bg-primary/20"
                      }`}
                      style={{ height: `${Math.max(percentage, 10)}%` }}
                    >
                      {/* Weight pill overlay for focus */}
                      {isLast && (
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded shadow-sm">
                          {item.weight}kg
                        </div>
                      )}
                    </div>
                    
                    <span className="text-[10px] font-bold text-outline mt-2 tracking-wider">
                      {item.month}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* AI Recommendation Panel */}
          <div className="p-6 rounded-2xl bg-secondary-container text-on-secondary-container shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3 text-secondary">
                <Sparkles size={18} className="text-secondary fill-secondary" />
                <span className="font-label-lg font-bold uppercase tracking-wider text-xs">AI Insight</span>
              </div>
              
              <h4 className="font-headline-sm text-lg font-extrabold mb-2 select-none">
                {isGeneratingAI ? "Generating..." : aiInsightTitle}
              </h4>
              <p className="text-sm opacity-90 leading-relaxed font-medium">
                {isGeneratingAI ? "Consulting CoachTrack AI backend engines to audit client..." : aiInsightDesc}
              </p>
            </div>

            <div className="flex gap-2.5 mt-6">
              <button 
                onClick={() => {
                  onSendFeedback(aiInsightDesc);
                  alert(isBilingual ? "Insight dihantar kepada log makanan dan WhatsApp Sarah!" : "Insight pushed directly to Sarah's notifications panel!");
                }}
                className="flex-1 py-2.5 bg-on-secondary-container text-white rounded-xl font-label-lg font-bold hover:scale-[1.02] transition-transform text-sm cursor-pointer"
              >
                {t.send}
              </button>
              <button 
                onClick={() => {
                  const reply = prompt(
                    isBilingual ? "Ubah cadangan AI:" : "Edit AI Suggestion:", 
                    aiInsightDesc
                  );
                  if (reply) setAiInsightDesc(reply);
                }}
                className="flex-1 py-2.5 bg-transparent border border-on-secondary-container text-on-secondary-container rounded-xl font-label-lg font-semibold hover:bg-on-secondary-container/10 transition-colors text-sm"
              >
                {t.edit}
              </button>
            </div>
          </div>
        </div>

        {/* Lower Bento Grid: Photos on Left, Notes on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Progress Photos Zone */}
          <div className="lg:col-span-8 p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-sm">
            <div className="flex justify-between items-center mb-5">
              <h3 className="font-headline-sm text-lg font-bold text-on-surface">{t.progressPhoto}</h3>
              
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="text-primary font-label-lg font-bold flex items-center gap-1 hover:text-surface-tint"
              >
                📸 {t.uploadPhoto}
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={fileSelected} 
                accept="image/*" 
                className="hidden" 
              />
            </div>

            {/* Photo Grid with Dropzone support */}
            <div 
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`grid grid-cols-3 gap-4 p-2 rounded-xl border-2 transition-colors ${
                dragActive ? "border-dashed border-primary bg-primary-container/10" : "border-transparent"
              }`}
            >
              {currentClient.photos.map((photo, idx) => (
                <div key={idx} className="aspect-[3/4] rounded-xl overflow-hidden relative group shadow-xs">
                  <img 
                    src={photo.url} 
                    alt={photo.monthLabel} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-xs text-white text-[10px] font-extrabold p-2.5">
                    {photo.monthLabel}
                  </div>
                </div>
              ))}

              {/* Upload Box Dropzone Indicator */}
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="aspect-[3/4] rounded-xl overflow-hidden relative border-2 border-dashed border-outline-variant hover:border-primary hover:bg-surface-container-low transition-all flex flex-col items-center justify-center text-outline group cursor-pointer"
              >
                <UploadCloud size={28} className="group-hover:text-primary transition-colors" />
                <span className="text-[10px] font-bold mt-2 text-outline-variant group-hover:text-primary uppercase tracking-wider">
                  Bulan {currentClient.photos.length + 1}
                </span>
              </button>
            </div>
          </div>

          {/* Sessions Notes Zone */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-sm flex flex-col justify-between h-full">
              <div>
                <h3 className="font-headline-sm text-lg font-bold mb-4 text-on-surface">{t.sessionNotes}</h3>
                
                <div className="space-y-4 max-h-[280px] overflow-y-auto pr-1">
                  {currentClient.notes.map((note, idx) => (
                    <div 
                      key={idx}
                      className={`border-l-3 pl-3.5 py-1 ${
                        idx === 0 ? "border-primary-container" : "border-outline-variant"
                      }`}
                    >
                      <p className="text-xs font-extrabold text-on-surface flex items-center gap-1 text-primary">
                        📝 {isBilingual ? note.dateBM : note.dateEN}
                      </p>
                      <p className="text-body-sm text-on-surface-variant italic mt-1 font-medium leading-relaxed">
                        "{isBilingual ? note.textBM : note.textEN}"
                      </p>
                    </div>
                  ))}

                  {currentClient.notes.length === 0 && (
                    <div className="text-center py-6 text-outline text-xs italic font-medium">
                      No session notes recorded. Click below to add one.
                    </div>
                  )}
                </div>
              </div>

              <button 
                onClick={() => setIsAddNoteOpen(true)}
                className="w-full mt-6 py-3 bg-surface-container-high rounded-xl text-on-surface text-label-lg font-bold hover:bg-primary hover:text-white transition-all text-sm cursor-pointer"
              >
                + {t.newNote}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* MODAL: Add New Session Observation Note */}
      {isAddNoteOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white max-w-md w-full rounded-2xl shadow-xl p-6 relative border border-outline-variant/30"
          >
            <button 
              onClick={() => setIsAddNoteOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-surface-container-high text-on-surface"
            >
              🔎
            </button>

            <h3 className="font-headline-sm text-primary mb-4 flex items-center gap-2">
              <FileText /> {t.addCustomNote}
            </h3>

            <form onSubmit={handleAddNoteSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-on-surface-variant mb-1.5">
                  {currentClient.name}'s Progress Note
                </label>
                <textarea 
                  required
                  placeholder={t.notePlaceholder}
                  rows={4}
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:border-prmary focus:outline-none text-sm font-medium"
                ></textarea>
              </div>

              <div className="flex gap-3 justify-end pt-3 border-t border-outline-variant/30">
                <button 
                  type="button" 
                  onClick={() => setIsAddNoteOpen(false)}
                  className="px-4 py-2 rounded-lg text-sm font-semibold hover:bg-surface-container-high text-on-surface-variant"
                >
                  {t.cancel}
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2 rounded-lg text-sm font-bold bg-primary text-white hover:bg-surface-tint shadow-md"
                >
                  {t.save}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
