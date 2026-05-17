export type CallStatus = "traite" | "transfere" | "en_cours" | "manque";

export interface CallRecord {
  id: string;
  caller: string;
  time: string;
  duration: string;
  scenario: string;
  status: CallStatus;
  summary: string;
  language: "FR" | "EN";
  sentiment: "positif" | "neutre" | "urgent";
}

export interface StatItem {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down" | "stable";
}

export const hotelInfo = {
  name: "Hotel Les Palmiers",
  location: "Nice, Cote d Azur",
  plan: "Assistant IA Pro",
};

export const stats: StatItem[] = [
  { label: "Appels aujourd hui", value: "47", change: "+12%", trend: "up" },
  { label: "Taux de resolution IA", value: "89%", change: "+4%", trend: "up" },
  { label: "Temps moyen", value: "2m 14s", change: "-18s", trend: "up" },
  { label: "Transferts humains", value: "6", change: "-2", trend: "down" },
];

export const weeklyCalls = [
  { jour: "Lun", appels: 32, resolus: 28 },
  { jour: "Mar", appels: 41, resolus: 36 },
  { jour: "Mer", appels: 38, resolus: 34 },
  { jour: "Jeu", appels: 45, resolus: 40 },
  { jour: "Ven", appels: 52, resolus: 47 },
  { jour: "Sam", appels: 61, resolus: 54 },
  { jour: "Dim", appels: 47, resolus: 42 },
];

export const scenarioDistribution = [
  { name: "Reservation", value: 34, color: "#40E0D0" },
  { name: "Arrivee tardive", value: 18, color: "#00BFFF" },
  { name: "Informations", value: 22, color: "#DEB887" },
  { name: "Reclamation", value: 8, color: "#FFA500" },
  { name: "Autre", value: 18, color: "#94a3b8" },
];

export const recentCalls: CallRecord[] = [
  {
    id: "1",
    caller: "+33 6 ** ** 42 18",
    time: "14:32",
    duration: "3m 02s",
    scenario: "Reservation chambre double",
    status: "traite",
    summary:
      "Client souhaite une chambre double vue mer du 22 au 25 juin. Tarif annonce. Confirmation par e-mail demandee.",
    language: "FR",
    sentiment: "positif",
  },
  {
    id: "2",
    caller: "+33 7 ** ** 91 03",
    time: "13:58",
    duration: "1m 45s",
    scenario: "Arrivee tardive",
    status: "traite",
    summary:
      "Arrivee prevue vers 23h30. Consignes d acces nocturne transmises. Reception informee par SMS.",
    language: "FR",
    sentiment: "neutre",
  },
  {
    id: "3",
    caller: "+44 7 ** ** 55 21",
    time: "13:12",
    duration: "4m 18s",
    scenario: "Demande spa et petit-dejeuner",
    status: "transfere",
    summary:
      "Questions sur le forfait spa et horaires du brunch. Transfert vers reception pour offre groupe.",
    language: "EN",
    sentiment: "neutre",
  },
  {
    id: "4",
    caller: "+33 6 ** ** 77 44",
    time: "12:40",
    duration: "0m 52s",
    scenario: "Appel manque",
    status: "manque",
    summary: "Appel interrompu avant qualification. Rappel automatique programme.",
    language: "FR",
    sentiment: "urgent",
  },
  {
    id: "5",
    caller: "+33 6 ** ** 33 09",
    time: "11:05",
    duration: "2m 31s",
    scenario: "Modification reservation",
    status: "traite",
    summary:
      "Prolongation d une nuit confirmee. Disponibilite verifiee. Mise a jour PMS notifiee a la reception.",
    language: "FR",
    sentiment: "positif",
  },
];

export const liveMetrics = {
  assistantActive: true,
  queueLength: 0,
  satisfaction: 4.7,
  callsPerHour: 8,
};

export const navSections = [
  { id: "overview", label: "Vue generale" },
  { id: "calls", label: "Appels" },
  { id: "analytics", label: "Statistiques" },
  { id: "config", label: "Configuration" },
];
