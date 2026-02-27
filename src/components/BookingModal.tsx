import { useState, useMemo } from "react";
import { format, differenceInDays } from "date-fns";
import { fr } from "date-fns/locale";
import { CalendarIcon, Clock, User, Phone, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { ROOMS_DATA } from "@/data/rooms";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const ARRIVAL_TIMES = [
  "12:00", "13:00", "14:00", "15:00", "16:00",
  "17:00", "18:00", "19:00", "20:00", "21:00", "22:00",
];

interface BookingModalProps {
  trigger?: React.ReactNode;
}

const BookingModal = ({ trigger }: BookingModalProps) => {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [arrivalDate, setArrivalDate] = useState<Date>();
  const [departureDate, setDepartureDate] = useState<Date>();
  const [arrivalTime, setArrivalTime] = useState("");
  const [selectedRoom, setSelectedRoom] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const nights = useMemo(() => {
    if (!arrivalDate || !departureDate) return 0;
    const diff = differenceInDays(departureDate, arrivalDate);
    return diff > 0 ? diff : 0;
  }, [arrivalDate, departureDate]);

  const totalPrice = useMemo(() => {
    const room = ROOMS_DATA.find((r) => r.id === selectedRoom);
    if (!room || nights === 0) return 0;
    return room.price * nights;
  }, [selectedRoom, nights]);

  const resetForm = () => {
    setArrivalDate(undefined);
    setDepartureDate(undefined);
    setArrivalTime("");
    setSelectedRoom("");
    setName("");
    setPhone("");
    setEmail("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!arrivalDate || !departureDate || !selectedRoom || !name.trim() || !phone.trim() || !email.trim()) {
      toast({
        title: "Champs requis",
        description: "Veuillez remplir tous les champs obligatoires.",
        variant: "destructive",
      });
      return;
    }

    if (nights <= 0) {
      toast({
        title: "Dates invalides",
        description: "La date de départ doit être après la date d'arrivée.",
        variant: "destructive",
      });
      return;
    }

    const room = ROOMS_DATA.find((r) => r.id === selectedRoom);
    if (!room) return;

    setLoading(true);
    const { error } = await supabase.from("reservations").insert({
      guest_name: name.trim(),
      guest_phone: phone.trim(),
      guest_email: email.trim(),
      room_id: selectedRoom,
      room_name: room.name,
      arrival_date: format(arrivalDate, "yyyy-MM-dd"),
      departure_date: format(departureDate, "yyyy-MM-dd"),
      arrival_time: arrivalTime || null,
      nights,
      total_price: totalPrice,
    });
    setLoading(false);

    if (error) {
      toast({
        title: "Erreur",
        description: "Impossible d'enregistrer la réservation. Réessayez.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Réservation confirmée ✅",
      description: `${room.name} — ${nights} nuit${nights > 1 ? "s" : ""} — ${totalPrice.toLocaleString("fr-FR")} FCFA`,
    });
    resetForm();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button size="lg" className="rounded-full px-8 gap-2">
            Réserver maintenant
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Réserver une chambre</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 pt-2">
          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Date d'arrivée *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !arrivalDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {arrivalDate ? format(arrivalDate, "dd MMM yyyy", { locale: fr }) : "Arrivée"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={arrivalDate}
                    onSelect={setArrivalDate}
                    disabled={(date) => date < new Date()}
                    initialFocus
                    className="p-3 pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label>Date de départ *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !departureDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {departureDate ? format(departureDate, "dd MMM yyyy", { locale: fr }) : "Départ"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={departureDate}
                    onSelect={setDepartureDate}
                    disabled={(date) => date <= (arrivalDate || new Date())}
                    initialFocus
                    className="p-3 pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Heure d'arrivée */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Clock className="h-4 w-4" /> Heure d'arrivée
            </Label>
            <Select value={arrivalTime} onValueChange={setArrivalTime}>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner l'heure" />
              </SelectTrigger>
              <SelectContent>
                {ARRIVAL_TIMES.map((time) => (
                  <SelectItem key={time} value={time}>{time}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Chambre */}
          <div className="space-y-2">
            <Label>Chambre *</Label>
            <Select value={selectedRoom} onValueChange={setSelectedRoom}>
              <SelectTrigger>
                <SelectValue placeholder="Choisir une chambre" />
              </SelectTrigger>
              <SelectContent>
                {ROOMS_DATA.map((room) => (
                  <SelectItem key={room.id} value={room.id}>
                    {room.name} — {room.price.toLocaleString("fr-FR")} FCFA/nuit
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Prix total */}
          {totalPrice > 0 && (
            <div className="rounded-xl bg-secondary p-4 text-center">
              <p className="text-sm text-muted-foreground mb-1">
                {nights} nuit{nights > 1 ? "s" : ""}
              </p>
              <p className="text-2xl font-bold text-primary">
                {totalPrice.toLocaleString("fr-FR")} FCFA
              </p>
            </div>
          )}

          {/* Client info */}
          <div className="space-y-3">
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <User className="h-4 w-4" /> Nom complet *
              </Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jean Dupont" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Phone className="h-4 w-4" /> Téléphone *
                </Label>
                <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="06 12 34 56 78" />
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Mail className="h-4 w-4" /> Email *
                </Label>
                <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jean@email.com" />
              </div>
            </div>
          </div>

          <Button type="submit" className="w-full rounded-full" size="lg" disabled={loading}>
            {loading ? "Envoi en cours…" : "Confirmer la réservation"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;
