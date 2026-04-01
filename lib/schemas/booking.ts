import { z } from "zod";

export const bookingSchema = z.object({
  service: z.string().min(1, "Veuillez sélectionner un soin"),
  date: z.string().min(1, "Veuillez sélectionner une date"),
  time: z.string().min(1, "Veuillez sélectionner un créneau horaire"),
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Veuillez entrer une adresse email valide"),
  phone: z.string().min(8, "Veuillez entrer un numéro de téléphone valide"),
  message: z.string().optional(),
});

export type BookingFormData = z.infer<typeof bookingSchema>;

export const services = [
  { id: "kinesitherapie-generale", label: "Kinésithérapie générale" },
  { id: "kinesitherapie-sportive", label: "Kinésithérapie sportive" },
  { id: "reeducation-post-operatoire", label: "Rééducation post-opératoire" },
  { id: "drainage-lymphatique", label: "Drainage lymphatique" },
  { id: "kinesitherapie-respiratoire", label: "Kinésithérapie respiratoire" },
  { id: "therapie-manuelle", label: "Thérapie manuelle" },
] as const;

export const timeSlots = [
  "08:00",
  "08:30",
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
] as const;

/** Saturday has shorter hours */
export const saturdaySlots = [
  "08:00",
  "08:30",
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
] as const;
