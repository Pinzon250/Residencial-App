import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Home, 
  CreditCard, 
  FileText, 
  Calendar, 
  Car, 
  Bell, 
  Users, 
  Settings,
  DollarSign,
  AlertCircle,
  CheckCircle,
  Clock
} from "lucide-react";
import Sidebar from "@/components/Sidebar";
import DashboardMetrics from "@/components/DashboardMetrics";
import PaymentSection from "@/components/PaymentSection";
import NewsSection from "@/components/NewsSection";
import ReservationsSection from "@/components/ReservationsSection";
import DocumentsSection from "@/components/DocumentsSection";
import ParkingSection from "@/components/ParkingSection";
import AdminPanel from "@/components/AdminPanel";

const Index = () => {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [userRole, setUserRole] = useState("resident"); // resident or admin

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return <DashboardMetrics userRole={userRole} />;
      case "payments":
        return <PaymentSection />;
      case "news":
        return <NewsSection />;
      case "reservations":
        return <ReservationsSection />;
      case "documents":
        return <DocumentsSection />;
      case "parking":
        return <ParkingSection />;
      case "admin":
        return userRole === "admin" ? <AdminPanel /> : <div>Acceso restringido</div>;
      default:
        return <DashboardMetrics userRole={userRole} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex w-full">
      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        userRole={userRole}
        setUserRole={setUserRole}
      />
      
      <main className="flex-1 p-6 ml-64">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  {activeSection === "dashboard" && "Dashboard"}
                  {activeSection === "payments" && "Pagos"}
                  {activeSection === "news" && "Novedades"}
                  {activeSection === "reservations" && "Reservas"}
                  {activeSection === "documents" && "Documentos"}
                  {activeSection === "parking" && "Parqueadero"}
                  {activeSection === "admin" && "Panel Administrativo"}
                </h1>
                <p className="text-gray-600 mt-1">
                  {userRole === "admin" ? "Vista de Administrador" : "Vista de Residente"}
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <Button
                  variant={userRole === "admin" ? "default" : "outline"}
                  onClick={() => setUserRole(userRole === "admin" ? "resident" : "admin")}
                  className="flex items-center gap-2"
                >
                  <Users className="h-4 w-4" />
                  {userRole === "admin" ? "Cambiar a Residente" : "Cambiar a Admin"}
                </Button>
                
                <Button variant="outline" className="flex items-center gap-2">
                  <Bell className="h-4 w-4" />
                  Notificaciones
                  <Badge variant="destructive" className="ml-1">3</Badge>
                </Button>
              </div>
            </div>
          </div>

          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default Index;