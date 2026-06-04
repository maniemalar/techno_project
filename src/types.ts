export interface Exercise {
  id: string;
  name: string;
  category: string;
  sets: number;
  reps: string;
  rest: string;
}

export interface Client {
  id: string;
  name: string;
  avatar?: string;
  goalEN: string;
  goalBM: string;
  targetWeight: number;
  currentWeight: number;
  progressPercentage: number;
  nextSessionEN: string;
  nextSessionBM: string;
  limitationsEN?: string;
  limitationsBM?: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  weightHistory: { month: string; weight: number }[];
  photos: { monthLabel: string; url: string; delay_alt?: string }[];
  notes: { dateEN: string; dateBM: string; textEN: string; textBM: string }[];
  proteinLeft?: number;
  proteinGoal?: number;
  carbsLeft?: number;
  carbsGoal?: number;
}

export interface FoodLogItem {
  id: string;
  name: string;
  calories: number;
  mealType: "Breakfast" | "Morning Tea" | "Lunch" | "Afternoon Snack" | "Dinner";
  time: string;
  tags?: string[];
  imageUrl: string;
}

export interface SessionItem {
  id: string;
  clientName: string;
  initials: string;
  time: string;
  typeEN: string;
  typeBM: string;
  status: "CONFIRMED" | "PENDING";
  bgClass: string;
  textClass: string;
}

export interface AlertItem {
  id: string;
  titleEN: string;
  titleBM: string;
  subtitleEN: string;
  subtitleBM: string;
  icon: string;
}

export interface PendingUpdate {
  id: string;
  name: string;
  typeEN: string;
  typeBM: string;
}

export interface AISuggestion {
  id: string;
  titleEN: string;
  titleBM: string;
  descriptionEN: string;
  descriptionBM: string;
  matchScore: string;
  type: "Power" | "Recovery";
}

export type Language = "EN" | "BM";
export type UserRole = "Trainer" | "Client";

export const translations = {
  EN: {
    appTitle: "CoachTrack MY",
    trainerDashboard: "Trainer Dashboard",
    traineeDashboard: "Trainee Dashboard",
    switchingTo: "Switching View",
    searchPlaceholder: "Search client...",
    currentWeight: "Current",
    nextSession: "Next",
    weightProgress: "Weight Progress",
    goal: "Goal",
    aiInsight: "AI Insight",
    proteinDeficiency: "Protein Deficiency",
    proteinDeficiencyDesc: "Sarah did not reach her daily protein goal of 15% this week. Suggest adding whey protein after today's session.",
    send: "Send",
    edit: "Edit",
    uploadPhoto: "Upload",
    progressPhoto: "Progress Photos",
    sessionNotes: "Session Notes",
    newNote: "New Note",
    addCustomNote: "Add Custom Note",
    notePlaceholder: "Write session observation here...",
    cancel: "Cancel",
    save: "Save",
    workouts: "Workouts",
    nutrition: "Nutrition",
    messages: "Messages",
    dashboard: "Dashboard",
    addClient: "Add Client",
    assignWorkout: "Assign Workout",
    sendReminder: "Send Reminder",
    reviewAi: "Review AI",
    todaysSessions: "Today's Sessions",
    viewCalendar: "View Calendar",
    alerts: "Alerts",
    pendingUpdates: "Pending Updates",
    dailyCalories: "Daily Calories",
    caloriesRemaining: "remaining",
    aiMealSuggestion: "AI Meal Suggestion",
    todaysFoodLog: "Today's Food Log",
    logMeal: "Log Meal",
    trainersCorner: "Trainer's Corner",
    connectedWith: "Connected with",
    sendFeedback: "Send Nutrition Feedback",
    streak: "Streak",
    days: "Days",
    weightTrend: "Weight Trend",
    nutritionLog: "Nutrition Log",
    left: "Left",
    aiTipOfTheDay: "AI Tip of the Day",
    learnMore: "Learn More",
    quickActions: "Quick Actions",
    logWorkout: "Log Workout",
    workoutName: "Workout Name",
    customExercisePlaceholder: "Add Custom Exercise...",
    coachingNotes: "Coaching Notes (Sent to Client)",
    saveDraft: "Save Draft",
    finishPlan: "Finish Plan",
    addExercise: "Add Custom Exercise or Search Library",
    protein: "Protein",
    carbs: "Carbs",
    fats: "Fats",
    streakAlert: "You're on a 12-day streak. Keep it up!",
    selamatPagi: "Selamat Pagi",
    goodMorning: "Good Morning",
    welcomeTrainer: "Here's your summary for today",
    addMealTitle: "Add New Meal Entry",
    foodNameLabel: "Food/Meal Name",
    caloriesLabel: "Calories (kcal)",
    mealTypeLabel: "Category (Breakfast, Lunch, etc.)",
    selectCategory: "Select Category",
    addFoodButton: "Add Food Entry",
  },
  BM: {
    appTitle: "CoachTrack MY",
    trainerDashboard: "Papan Pemuka Jurulatih",
    traineeDashboard: "Papan Pemuka Klien",
    switchingTo: "Tukar Paparan",
    searchPlaceholder: "Cari klien...",
    currentWeight: "Semasa",
    nextSession: "Seterusnya",
    weightProgress: "Progress Berat Badan",
    goal: "Sasaran",
    aiInsight: "AI Insight",
    proteinDeficiency: "Kekurangan Protein",
    proteinDeficiencyDesc: "Sarah tidak mencapai sasaran protein harian sebanyak 15% minggu ini. Cadangkan penambahan whey protein selepas sesi hari ini.",
    send: "Hantar",
    edit: "Edit",
    uploadPhoto: "Muat Naik",
    progressPhoto: "Progress Foto",
    sessionNotes: "Nota Sesi",
    newNote: "Nota Baru",
    addCustomNote: "Tambah Nota Baru",
    notePlaceholder: "Tulis pemerhatian sesi di sini...",
    cancel: "Batal",
    save: "Simpan",
    workouts: "Workouts",
    nutrition: "Nutrition",
    messages: "Messages",
    dashboard: "Dashboard",
    addClient: "Tambah Klien",
    assignWorkout: "Agih Workout",
    sendReminder: "Hantar Peringatan",
    reviewAi: "Review AI",
    todaysSessions: "Sesi Hari Ini",
    viewCalendar: "Lihat Kalendar",
    alerts: "Alert",
    pendingUpdates: "Kemas Kini Tertunda",
    dailyCalories: "Kalori Harian",
    caloriesRemaining: "tinggal",
    aiMealSuggestion: "Cadangan Makanan AI",
    todaysFoodLog: "Log Makanan Hari Ini",
    logMeal: "Log Makanan",
    trainersCorner: "Trainer's Corner",
    connectedWith: "Berhubung dengan",
    sendFeedback: "Hantar Maklum Balas Nutrisi",
    streak: "Streak",
    days: "Hari",
    weightTrend: "Trend Berat Badan",
    nutritionLog: "Log Nutrisi",
    left: "Tinggal",
    aiTipOfTheDay: "Tip AI Hari Ini",
    learnMore: "Ketahui Lanjut",
    quickActions: "Tindakan Pantas",
    logWorkout: "Log Workout",
    workoutName: "Nama Latihan",
    customExercisePlaceholder: "Tambah Latihan Tersuai...",
    coachingNotes: "Nota Jurulatih (Dihantar kepada Klien)",
    saveDraft: "Simpan Draf",
    finishPlan: "Selesai Pelan",
    addExercise: "Tambah Latihan Tersuai atau Cari Perpustakaan",
    protein: "Protein",
    carbs: "Karbohidrat",
    fats: "Lemak",
    streakAlert: "Anda berada dalam streak 12 hari. Teruskan usaha!",
    selamatPagi: "Selamat Pagi",
    goodMorning: "Selamat Pagi",
    welcomeTrainer: "Berikut adalah ringkasan anda untuk hari ini",
    addMealTitle: "Tambah Entri Makanan Baru",
    foodNameLabel: "Nama Makanan/Hidangan",
    caloriesLabel: "Kalori (kcal)",
    mealTypeLabel: "Kategori (Sarapan, Makan Tengahari, dll.)",
    selectCategory: "Pilih Kategori",
    addFoodButton: "Tambah Makanan Baru",
  }
};
