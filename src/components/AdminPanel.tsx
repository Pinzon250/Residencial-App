import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  DollarSign, 
  Users, 
  AlertTriangle, 
  BarChart3,
  Calendar,
  FileText,
  Settings,
  TrendingUp,
  TrendingDown,
  Eye
} from "lucide-react";

const AdminPanel = () => {
  const financialData = {
    totalIncome: 2847500,
    totalExpenses: 1234600,
    pendingPayments: 567800,
    occupancyRate: 94.7,
    monthlyGrowth: 12.5
  };

  const recentTransactions = [
    { id: 1, resident: "Apt 101", amount: 184500, type: "Administración", date: "2024-06-18", status: "paid" },
    { id: 2, resident: "Apt 205", amount: 45000, type: "Parqueadero", date: "2024-06-18", status: "paid" },
    { id: 3, resident: "Apt 312", amount: 184500, type: "Administración", date: "2024-06-17", status: "pending" },
    { id: 4, resident: "Apt 108", amount: 25000, type: "Multa", date: "2024-06-17", status: "paid" },
  ];

  const pendingIssues = [
    { id: 1, type: "Mantenimiento", description: "Ascensor 2 fuera de servicio", priority: "high", apartment: "General" },
    { id: 2, type: "Pago", description: "Apt 205 - 2 meses en mora", priority: "high", apartment: "Apt 205" },
    { id: 3, type: "Reserva", description: "Conflicto en reserva salón social", priority: "medium", apartment: "Apt 310" },
    { id: 4, type: "Parqueadero", description: "Vehículo en espacio reservado", priority: "low", apartment: "P-23" },
  ];

  const upcomingMeetings = [
    { id: 1, title: "Asamblea General", date: "2024-06-25", time: "19:00", attendees: 45 },
    { id: 2, title: "Consejo Administrativo", date: "2024-06-30", time: "18:00", attendees: 8 },
    { id: 3, title: "Revisión Presupuesto", date: "2024-07-05", time: "16:00", attendees: 12 },
  ];

  return (
    <div className="space-y-6">
      {/* Métricas Principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ingresos Totales</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              ${financialData.totalIncome.toLocaleString()}
            </div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              +{financialData.monthlyGrowth}% vs mes anterior
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Gastos</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              ${financialData.totalExpenses.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Gastos operacionales
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mora</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              ${financialData.pendingPayments.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              23 apartamentos
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ocupación</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {financialData.occupancyRate}%
            </div>
            <p className="text-xs text-muted-foreground">
              142/150 apartamentos
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Balance</CardTitle>
            <BarChart3 className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              ${(financialData.totalIncome - financialData.totalExpenses).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Utilidad neta
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="financial" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="financial">Financiero</TabsTrigger>
          <TabsTrigger value="issues">Incidencias</TabsTrigger>
          <TabsTrigger value="meetings">Reuniones</TabsTrigger>
          <TabsTrigger value="reports">Reportes</TabsTrigger>
        </TabsList>

        <TabsContent value="financial" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Transacciones Recientes</CardTitle>
                <CardDescription>Últimos movimientos financieros</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentTransactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{transaction.resident}</p>
                        <p className="text-sm text-muted-foreground">
                          {transaction.type} • {new Date(transaction.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">${transaction.amount.toLocaleString()}</p>
                        <Badge variant={transaction.status === "paid" ? "default" : "destructive"}>
                          {transaction.status === "paid" ? "Pagado" : "Pendiente"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Deudores</CardTitle>
                <CardDescription>Apartamentos con pagos pendientes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { apt: "Apt 205", debt: 369000, months: 2 },
                    { apt: "Apt 312", debt: 184500, months: 1 },
                    { apt: "Apt 108", debt: 184500, months: 1 },
                    { apt: "Apt 501", debt: 553500, months: 3 },
                  ].map((debtor, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
                      <div>
                        <p className="font-medium text-red-800">{debtor.apt}</p>
                        <p className="text-sm text-red-600">{debtor.months} mes(es) en mora</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-red-800">${debtor.debt.toLocaleString()}</p>
                        <Button variant="outline" size="sm" className="mt-1">
                          Gestionar
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="issues" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Incidencias Pendientes</CardTitle>
              <CardDescription>Asuntos que requieren atención</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingIssues.map((issue) => (
                  <div key={issue.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg ${
                        issue.priority === "high" ? "bg-red-100" :
                        issue.priority === "medium" ? "bg-yellow-100" : "bg-green-100"
                      }`}>
                        <AlertTriangle className={`h-5 w-5 ${
                          issue.priority === "high" ? "text-red-600" :
                          issue.priority === "medium" ? "text-yellow-600" : "text-green-600"
                        }`} />
                      </div>
                      <div>
                        <p className="font-medium">{issue.description}</p>
                        <p className="text-sm text-muted-foreground">
                          {issue.type} • {issue.apartment}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={
                        issue.priority === "high" ? "destructive" :
                        issue.priority === "medium" ? "default" : "secondary"
                      }>
                        {issue.priority === "high" ? "Alta" :
                         issue.priority === "medium" ? "Media" : "Baja"}
                      </Badge>
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="meetings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Próximas Reuniones</CardTitle>
              <CardDescription>Agenda de reuniones programadas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingMeetings.map((meeting) => (
                  <div key={meeting.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Calendar className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">{meeting.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(meeting.date).toLocaleDateString()} • {meeting.time}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{meeting.attendees} asistentes</p>
                      <Button variant="outline" size="sm" className="mt-1">
                        Gestionar
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Reportes Financieros</CardTitle>
                <CardDescription>Genera reportes de ingresos y gastos</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full justify-start" variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Reporte de Ingresos Mensual
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Estado de Cartera
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Gastos Operacionales
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Reportes Operacionales</CardTitle>
                <CardDescription>Reportes de gestión y operación</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full justify-start" variant="outline">
                  <Users className="h-4 w-4 mr-2" />
                  Reporte de Ocupación
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Registro de Incidencias
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Calendar className="h-4 w-4 mr-2" />
                  Uso de Áreas Comunes
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminPanel;