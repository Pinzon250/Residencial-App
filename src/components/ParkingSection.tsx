import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Car, MapPin, Plus, Search, AlertTriangle, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ParkingSection = () => {
  const [searchSpot, setSearchSpot] = useState("");
  const { toast } = useToast();

  // Simulación de datos de parqueadero
  const parkingSpots = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    number: `P-${String(i + 1).padStart(2, '0')}`,
    level: Math.floor(i / 25) + 1,
    section: String.fromCharCode(65 + Math.floor((i % 25) / 5)), // A, B, C, D, E
    status: Math.random() > 0.15 ? 'occupied' : 'available',
    resident: Math.random() > 0.15 ? `Apt ${Math.floor(Math.random() * 150) + 1}` : null,
    vehicle: Math.random() > 0.15 ? `ABC-${Math.floor(Math.random() * 900) + 100}` : null,
    type: Math.random() > 0.8 ? 'visitor' : 'resident'
  }));

  const myParking = {
    number: "P-14",
    level: 2,
    section: "A",
    vehicle: "XYZ-123",
    status: "occupied"
  };

  const violations = [
    {
      id: 1,
      spot: "P-23",
      violation: "Parqueado en lugar reservado",
      date: "2024-06-18",
      fine: 50000,
      status: "pending"
    },
    {
      id: 2,
      spot: "P-45",
      violation: "Exceso de tiempo límite",
      date: "2024-06-15",
      fine: 25000,
      status: "paid"
    }
  ];

  const filteredSpots = parkingSpots.filter(spot => 
    spot.number.toLowerCase().includes(searchSpot.toLowerCase()) ||
    spot.resident?.toLowerCase().includes(searchSpot.toLowerCase()) ||
    spot.vehicle?.toLowerCase().includes(searchSpot.toLowerCase())
  );

  const availableSpots = parkingSpots.filter(spot => spot.status === 'available').length;
  const occupiedSpots = parkingSpots.filter(spot => spot.status === 'occupied').length;
  const visitorSpots = parkingSpots.filter(spot => spot.type === 'visitor').length;

  const handleReportViolation = () => {
    toast({
      title: "Reporte enviado",
      description: "Tu reporte de violación ha sido enviado al administrador.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Gestión de Parqueadero</h2>
          <p className="text-muted-foreground">Administra los espacios de parqueadero</p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Reportar Violación
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Reportar Violación de Parqueadero</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="spot-number">Número de Espacio</Label>
                <Input
                  id="spot-number"
                  placeholder="Ej: P-15"
                />
              </div>
              <div>
                <Label htmlFor="violation-type">Tipo de Violación</Label>
                <Input
                  id="violation-type"
                  placeholder="Ej: Parqueado en lugar reservado"
                />
              </div>
              <div>
                <Label htmlFor="vehicle-plate">Placa del Vehículo</Label>
                <Input
                  id="vehicle-plate"
                  placeholder="Ej: ABC-123"
                />
              </div>
              <Button onClick={handleReportViolation} className="w-full">
                Enviar Reporte
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Estadísticas del Parqueadero */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Espacios</CardTitle>
            <Car className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">100</div>
            <p className="text-xs text-muted-foreground">Capacidad total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ocupados</CardTitle>
            <Car className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{occupiedSpots}</div>
            <p className="text-xs text-muted-foreground">{((occupiedSpots/100)*100).toFixed(1)}% ocupación</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Disponibles</CardTitle>
            <Car className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{availableSpots}</div>
            <p className="text-xs text-muted-foreground">Espacios libres</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Visitantes</CardTitle>
            <MapPin className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{visitorSpots}</div>
            <p className="text-xs text-muted-foreground">Espacios reservados</p>
          </CardContent>
        </Card>
      </div>

      {/* Mi Parqueadero */}
      <Card>
        <CardHeader>
          <CardTitle>Mi Espacio de Parqueadero</CardTitle>
          <CardDescription>Información de tu espacio asignado</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6 p-4 bg-blue-50 rounded-lg">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Car className="h-8 w-8 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold">{myParking.number}</h3>
              <p className="text-muted-foreground">
                Nivel {myParking.level} - Sección {myParking.section}
              </p>
              <p className="text-sm text-gray-600">Vehículo: {myParking.vehicle}</p>
            </div>
            <Badge variant="default" className="bg-green-600">
              <CheckCircle className="h-3 w-3 mr-1" />
              Ocupado
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Búsqueda y Lista de Espacios */}
      <Card>
        <CardHeader>
          <CardTitle>Todos los Espacios</CardTitle>
          <CardDescription>Vista general del parqueadero</CardDescription>
          <div className="flex gap-4 items-center mt-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por espacio, apto o placa..."
                value={searchSpot}
                onChange={(e) => setSearchSpot(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
            {filteredSpots.slice(0, 50).map((spot) => (
              <div
                key={spot.id}
                className={`
                  p-3 rounded-lg border-2 text-center cursor-pointer transition-all hover:scale-105
                  ${spot.status === 'available' 
                    ? 'bg-green-50 border-green-200 hover:bg-green-100' 
                    : 'bg-red-50 border-red-200 hover:bg-red-100'
                  }
                  ${spot.number === myParking.number ? 'ring-2 ring-blue-500' : ''}
                `}
                title={`${spot.number} - ${spot.status === 'available' ? 'Disponible' : `${spot.resident} - ${spot.vehicle}`}`}
              >
                <div className="text-xs font-medium">{spot.number}</div>
                <div className="mt-1">
                  {spot.status === 'available' ? (
                    <div className="w-4 h-4 mx-auto bg-green-500 rounded"></div>
                  ) : (
                    <Car className="w-4 h-4 mx-auto text-red-500" />
                  )}
                </div>
                {spot.type === 'visitor' && (
                  <div className="text-xs text-blue-600 mt-1">V</div>
                )}
              </div>
            ))}
          </div>
          
          <div className="flex items-center justify-center gap-6 mt-6 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span className="text-sm">Disponible</span>
            </div>
            <div className="flex items-center gap-2">
              <Car className="w-4 h-4 text-red-500" />
              <span className="text-sm">Ocupado</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-500 rounded"></div>
              <span className="text-sm">Mi espacio</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-blue-600 font-bold">V</span>
              <span className="text-sm">Visitante</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Multas y Violaciones */}
      <Card>
        <CardHeader>
          <CardTitle>Multas y Violaciones</CardTitle>
          <CardDescription>Registro de infracciones</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {violations.map((violation) => (
              <div key={violation.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">{violation.violation}</p>
                  <p className="text-sm text-muted-foreground">
                    Espacio: {violation.spot} • {new Date(violation.date).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold">${violation.fine.toLocaleString()}</p>
                  <Badge variant={violation.status === "paid" ? "default" : "destructive"}>
                    {violation.status === "paid" ? "Pagada" : "Pendiente"}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ParkingSection;