import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  CreditCard, 
  FileText, 
  Calendar, 
  Car, 
  Bell, 
  Users, 
  Settings,
  BarChart3,
  Shield
} from "lucide-react";

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  userRole: string;
  setUserRole: (role: string) => void;
}

const Sidebar = ({ activeSection, setActiveSection, userRole }: SidebarProps) => {
  const residentMenuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "payments", label: "Pagos", icon: CreditCard },
    { id: "news", label: "Novedades", icon: Bell },
    { id: "reservations", label: "Reservas", icon: Calendar },
    { id: "documents", label: "Documentos", icon: FileText },
    { id: "parking", label: "Parqueadero", icon: Car },
  ];

  const adminMenuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "admin", label: "Panel Admin", icon: Shield },
    { id: "payments", label: "Gestión Pagos", icon: CreditCard },
    { id: "news", label: "Gestión Noticias", icon: Bell },
    { id: "reservations", label: "Gestión Reservas", icon: Calendar },
    { id: "documents", label: "Documentos", icon: FileText },
    { id: "parking", label: "Gestión Parqueadero", icon: Car },
  ];

  const menuItems = userRole === "admin" ? adminMenuItems : residentMenuItems;

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 shadow-sm">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <Home className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">ResidenciaApp</h2>
            <p className="text-sm text-gray-500">Gestión Integral</p>
          </div>
        </div>
      </div>

      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Button
              key={item.id}
              variant={activeSection === item.id ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start gap-3 h-12",
                activeSection === item.id && "bg-blue-50 text-blue-700 hover:bg-blue-50"
              )}
              onClick={() => setActiveSection(item.id)}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Button>
          );
        })}
      </nav>

      <div className="absolute bottom-4 left-4 right-4">
        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <Users className="h-4 w-4 text-gray-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">
                {userRole === "admin" ? "Admin" : "Residente"}
              </p>
              <p className="text-xs text-gray-500">usuario@ejemplo.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;