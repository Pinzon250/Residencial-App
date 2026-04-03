import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  DollarSign, 
  Users, 
  Car, 
  AlertCircle,
  CheckCircle,
  Clock,
  TrendingUp,
  Calendar
} from "lucide-react";

interface DashboardMetricsProps {
  userRole: string;
}

const DashboardMetrics = ({ userRole }: DashboardMetricsProps) => {
  if (userRole === "admin") {
    return (
      <div className="space-y-6">
        {/* Métricas principales para admin */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Ingresos del Mes</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">$2,847,500</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+12.5%</span> vs mes anterior
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pagos Pendientes</CardTitle>
              <AlertCircle className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">23</div>
              <p className="text-xs text-muted-foreground">
                $567,800 en mora
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Ocupación</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">142/150</div>
              <Progress value={94.7} className="mt-2" />
              <p className="text-xs text-muted-foreground mt-1">94.7% ocupado</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Parqueaderos</CardTitle>
              <Car className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">87/100</div>
              <Progress value={87} className="mt-2" />
              <p className="text-xs text-muted-foreground mt-1">13 disponibles</p>
            </CardContent>
          </Card>
        </div>

        {/* Gráficos y tablas adicionales */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Resumen Financiero</CardTitle>
              <CardDescription>Últimos 6 meses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Administración</span>
                  <span className="font-medium">$1,234,500</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Parqueaderos</span>
                  <span className="font-medium">$456,800</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Multas</span>
                  <span className="font-medium">$67,200</span>
                </div>
                <hr />
                <div className="flex justify-between items-center font-bold">
                  <span>Total Ingresos</span>
                  <span className="text-green-600">$1,758,500</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Próximas Reuniones</CardTitle>
              <CardDescription>Agenda administrativa</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-medium">Asamblea General</p>
                    <p className="text-sm text-muted-foreground">25 Jun - 7:00 PM</p>
                  </div>
                  <Badge variant="secondary">Confirmada</Badge>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Calendar className="h-5 w-5 text-gray-600" />
                  <div>
                    <p className="font-medium">Consejo Administrativo</p>
                    <p className="text-sm text-muted-foreground">30 Jun - 6:00 PM</p>
                  </div>
                  <Badge variant="outline">Pendiente</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Vista para residentes
  return (
    <div className="space-y-6">
      {/* Estado del residente */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Estado de Pagos</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">Al día</div>
            <p className="text-xs text-muted-foreground">
              Último pago: 15 Jun 2024
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Próximo Pago</CardTitle>
            <Clock className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$184,500</div>
            <p className="text-xs text-muted-foreground">
              Vence: 15 Jul 2024
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mi Parqueadero</CardTitle>
            <Car className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">P-14</div>
            <p className="text-xs text-muted-foreground">
              Nivel 2 - Sección A
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Información adicional */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Últimas Novedades</CardTitle>
            <CardDescription>Anuncios importantes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <p className="font-medium">Mantenimiento Ascensores</p>
                <p className="text-sm text-muted-foreground">
                  El próximo sábado 22 de junio se realizará mantenimiento preventivo.
                </p>
                <p className="text-xs text-blue-600 mt-1">Hace 2 días</p>
              </div>
              <div className="border-l-4 border-green-500 pl-4">
                <p className="font-medium">Nueva App Móvil</p>
                <p className="text-sm text-muted-foreground">
                  Ya está disponible nuestra aplicación móvil para iOS y Android.
                </p>
                <p className="text-xs text-green-600 mt-1">Hace 1 semana</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Mis Reservas</CardTitle>
            <CardDescription>Próximas reservas activas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div>
                  <p className="font-medium">Salón Social</p>
                  <p className="text-sm text-muted-foreground">28 Jun - 2:00 PM</p>
                </div>
                <Badge variant="default">Confirmada</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">Cancha de Tenis</p>
                  <p className="text-sm text-muted-foreground">30 Jun - 6:00 PM</p>
                </div>
                <Badge variant="secondary">Pendiente</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardMetrics;