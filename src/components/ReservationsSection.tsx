import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Calendar, Clock, MapPin, Plus, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ReservationsSection = () => {
  const [newReservation, setNewReservation] = useState({
    area: "",
    date: "",
    time: "",
    duration: "",
    purpose: ""
  });
  const { toast } = useToast();

  const commonAreas = [
    { id: "salon", name: "Salón Social", capacity: 50, hourlyRate: 25000 },
    { id: "gym", name: "Gimnasio", capacity: 15, hourlyRate: 15000 },
    { id: "tennis", name: "Cancha de Tenis", capacity: 4, hourlyRate: 20000 },
    { id: "pool", name: "Zona de Piscina", capacity: 30, hourlyRate: 30000 },
    { id: "bbq", name: "Zona de Asados", capacity: 20, hourlyRate: 18000 },
    { id: "meeting", name: "Salón de Reuniones", capacity: 12, hourlyRate: 12000 }
  ];

  const reservations = [
    {
      id: 1,
      area: "Salón Social",
      date: "2024-06-28",
      time: "14:00",
      duration: "4 horas",
      status: "confirmed",
      purpose: "Cumpleaños familiar"
    },
    {
      id: 2,
      area: "Cancha de Tenis",
      date: "2024-06-30",
      time: "18:00",
      duration: "2 horas",
      status: "pending",
      purpose: "Partido semanal"
    },
    {
      id: 3,
      area: "Zona de Asados",
      date: "2024-07-05",
      time: "12:00",
      duration: "6 horas",
      status: "confirmed",
      purpose: "Reunión familiar"
    }
  ];

  const handleCreateReservation = () => {
    toast({
      title: "Reserva creada",
      description: "Tu reserva ha sido enviada para aprobación.",
    });
    setNewReservation({ area: "", date: "", time: "", duration: "", purpose: "" });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "cancelled": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Reservas</h2>
          <p className="text-muted-foreground">Gestiona las reservas de áreas comunes</p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Nueva Reserva
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Crear Nueva Reserva</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="area">Área Común</Label>
                <Select value={newReservation.area} onValueChange={(value) => setNewReservation({ ...newReservation, area: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona el área" />
                  </SelectTrigger>
                  <SelectContent>
                    {commonAreas.map((area) => (
                      <SelectItem key={area.id} value={area.id}>
                        {area.name} - ${area.hourlyRate.toLocaleString()}/hora
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">Fecha</Label>
                  <Input
                    id="date"
                    type="date"
                    value={newReservation.date}
                    onChange={(e) => setNewReservation({ ...newReservation, date: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="time">Hora</Label>
                  <Input
                    id="time"
                    type="time"
                    value={newReservation.time}
                    onChange={(e) => setNewReservation({ ...newReservation, time: e.target.value })}
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="duration">Duración</Label>
                <Select value={newReservation.duration} onValueChange={(value) => setNewReservation({ ...newReservation, duration: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona la duración" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 hora</SelectItem>
                    <SelectItem value="2">2 horas</SelectItem>
                    <SelectItem value="3">3 horas</SelectItem>
                    <SelectItem value="4">4 horas</SelectItem>
                    <SelectItem value="6">6 horas</SelectItem>
                    <SelectItem value="8">8 horas</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="purpose">Propósito</Label>
                <Textarea
                  id="purpose"
                  value={newReservation.purpose}
                  onChange={(e) => setNewReservation({ ...newReservation, purpose: e.target.value })}
                  placeholder="Describe el motivo de la reserva..."
                />
              </div>
              
              <Button onClick={handleCreateReservation} className="w-full">
                Crear Reserva
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Áreas Disponibles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {commonAreas.map((area) => (
          <Card key={area.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <MapPin className="h-5 w-5 text-blue-600" />
                {area.name}
              </CardTitle>
              <CardDescription className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {area.capacity} personas
                </span>
                <span className="font-medium text-green-600">
                  ${area.hourlyRate.toLocaleString()}/hora
                </span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">
                Ver Disponibilidad
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Mis Reservas */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Mis Reservas
          </CardTitle>
          <CardDescription>
            Revisa tus reservas activas y pasadas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reservations.map((reservation) => (
              <div key={reservation.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <MapPin className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">{reservation.area}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(reservation.date).toLocaleDateString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {reservation.time} - {reservation.duration}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{reservation.purpose}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant="outline" className={getStatusColor(reservation.status)}>
                    {reservation.status === "confirmed" ? "Confirmada" :
                     reservation.status === "pending" ? "Pendiente" : "Cancelada"}
                  </Badge>
                  <div className="flex gap-2 mt-2">
                    <Button variant="outline" size="sm">Editar</Button>
                    <Button variant="outline" size="sm" className="text-red-600 border-red-200 hover:bg-red-50">
                      Cancelar
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReservationsSection;