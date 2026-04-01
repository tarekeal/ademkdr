"use client";

import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { services, timeSlots, saturdaySlots } from "@/lib/schemas/booking";
import { Check, Loader2, CalendarDays, Clock } from "lucide-react";
import { fr } from "react-day-picker/locale";

type Step = "service" | "datetime" | "details" | "success";

export function BookingForm() {
  const [step, setStep] = useState<Step>("service");
  const [service, setService] = useState("");
  const [date, setDate] = useState<Date | undefined>();
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const isSunday = (d: Date) => d.getDay() === 0;
  const isPast = (d: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return d < today;
  };

  const selectedIsSaturday = date?.getDay() === 6;
  const availableSlots = selectedIsSaturday ? saturdaySlots : timeSlots;

  const formatDate = (d: Date) =>
    d.toLocaleDateString("fr-BE", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const serviceName = services.find((s) => s.id === service)?.label ?? "";

  async function handleSubmit() {
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service,
          date: date ? formatDate(date) : "",
          time,
          name,
          email,
          phone,
          message: message || undefined,
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Erreur lors de l'envoi");
      }
      setStep("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    } finally {
      setSubmitting(false);
    }
  }

  if (step === "success") {
    return (
      <div className="py-12 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <Check className="h-8 w-8 text-primary" />
        </div>
        <h3 className="text-2xl font-bold text-foreground">Demande envoyée !</h3>
        <p className="mt-2 text-muted-foreground">
          Votre demande de rendez-vous pour <strong>{serviceName}</strong> le{" "}
          <strong>{date ? formatDate(date) : ""}</strong> à <strong>{time}</strong> a bien été
          envoyée.
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Nous vous contacterons rapidement pour confirmer votre rendez-vous.
        </p>
        <Button
          className="mt-6"
          variant="outline"
          onClick={() => {
            setStep("service");
            setService("");
            setDate(undefined);
            setTime("");
            setName("");
            setEmail("");
            setPhone("");
            setMessage("");
          }}
        >
          Prendre un autre rendez-vous
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress indicator */}
      <div className="flex items-center justify-center gap-2">
        {(["service", "datetime", "details"] as const).map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                step === s
                  ? "bg-primary text-white"
                  : (["service", "datetime", "details"] as const).indexOf(step) > i
                    ? "bg-primary/20 text-primary"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              {i + 1}
            </div>
            {i < 2 && (
              <div
                className={`h-0.5 w-8 transition-colors ${
                  (["service", "datetime", "details"] as const).indexOf(step) > i
                    ? "bg-primary/40"
                    : "bg-muted"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Service selection */}
      {step === "service" && (
        <div className="space-y-4">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-foreground">Choisissez votre soin</h3>
            <p className="text-sm text-muted-foreground">
              Sélectionnez le type de consultation souhaitée
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {services.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setService(s.id);
                  setStep("datetime");
                }}
                className={`rounded-[var(--radius)] border p-4 text-left transition-all hover:border-primary hover:shadow-[var(--shadow-md)] ${
                  service === s.id ? "border-primary bg-primary/5" : "border-border"
                }`}
              >
                <span className="font-medium text-foreground">{s.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Date & Time */}
      {step === "datetime" && (
        <div className="space-y-4">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-foreground">
              <CalendarDays className="mr-2 inline-block h-5 w-5" />
              Choisissez une date et un créneau
            </h3>
            <p className="text-sm text-muted-foreground">{serviceName}</p>
          </div>

          <div className="flex flex-col items-start gap-6 lg:flex-row">
            {/* Calendar */}
            <Card className="shrink-0">
              <CardContent className="p-3">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(d) => {
                    setDate(d);
                    setTime("");
                  }}
                  locale={fr}
                  disabled={(d) => isSunday(d) || isPast(d)}
                  className="rounded-[var(--radius)]"
                />
              </CardContent>
            </Card>

            {/* Time slots */}
            {date && (
              <div className="w-full space-y-3">
                <p className="text-sm font-medium text-foreground">
                  <Clock className="mr-1 inline-block h-4 w-4" />
                  Créneaux disponibles — {formatDate(date)}
                </p>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
                  {availableSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`rounded-[var(--radius)] border px-3 py-2 text-sm font-medium transition-all ${
                        time === slot
                          ? "border-primary bg-primary text-white"
                          : "border-border text-foreground hover:border-primary"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setStep("service")}>
              Retour
            </Button>
            <Button disabled={!date || !time} onClick={() => setStep("details")}>
              Continuer
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Patient details */}
      {step === "details" && (
        <div className="space-y-4">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-foreground">Vos coordonnées</h3>
            <p className="text-sm text-muted-foreground">
              {serviceName} — {date ? formatDate(date) : ""} à {time}
            </p>
          </div>

          <div className="mx-auto max-w-md space-y-4">
            <div className="space-y-2">
              <Label htmlFor="booking-name">Nom complet *</Label>
              <Input
                id="booking-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jean Dupont"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="booking-email">Email *</Label>
              <Input
                id="booking-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jean@exemple.be"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="booking-phone">Téléphone *</Label>
              <Input
                id="booking-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+32 XXX XX XX XX"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="booking-message">Message (optionnel)</Label>
              <Textarea
                id="booking-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Informations complémentaires, prescription, etc."
                rows={3}
              />
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep("datetime")}>
                Retour
              </Button>
              <Button
                className="flex-1"
                disabled={!name || !email || !phone || submitting}
                onClick={handleSubmit}
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  "Confirmer le rendez-vous"
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
