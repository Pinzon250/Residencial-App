import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bell, Plus, Calendar, AlertTriangle, Info, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const NewsSection = () => {
  const [newNews, setNewNews] = useState({ title: "", content: "", type: "" });
  const { toast } = useToast();

  const news = [
    {
      id: 1,
      title: "Mantenimiento de Ascensores",
      content: "Se realizará mantenimiento preventivo de todos los ascensores el próximo sábado 22 de junio de 8:00 AM a 2:00 PM. Durante este tiempo, los ascensores no estarán disponibles.",
      type: "maintenance",
      date: "2024-06-18",
      priority: "high"
    },
    {
      id: 2,
      title: "Nueva Aplicación Móvil",
      content: "Ya está disponible nuestra nueva aplicación móvil para iOS y Android. Descárgala desde tu tienda de aplicaciones favorita y mantente conectado con tu residencia.",
      type: "announcement",
      date: "2024-06-10",
      priority: "medium"
    },
    {
      id: 3,
      title: "Horario de Gimnasio Actualizado",
      content: "A partir del 1 de julio, el gimnasio tendrá nuevos horarios: Lunes a Viernes 6:00 AM - 10:00 PM, Sábados y Domingos 8:00 AM - 8:00 PM.",
      type: "info",
      date: "2024-06-15",
      priority: "low"
    },
    {
      id: 4,
      title: "Asamblea General - 25 de Junio",
      content: "Se convoca a todos los propietarios a la Asamblea General que se realizará el 25 de junio a las 7:00 PM en el salón comunal. Temas: presupuesto anual y nuevas regulaciones.",
      type: "meeting",
      date: "2024-06-05",
      priority: "high"
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "maintenance": return <AlertTriangle className="h-4 w-4" />;
      case "announcement": return <Bell className="h-4 w-4" />;
      case "info": return <Info className="h-4 w-4" />;
      case "meeting": return <Calendar className="h-4 w-4" />;
      default: return <Info className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "maintenance": return "bg-orange-100 text-orange-800";
      case "announcement": return "bg-blue-100 text-blue-800";
      case "info": return "bg-gray-100 text-gray-800";
      case "meeting": return "bg-purple-100 text-purple-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "border-l-red-500 bg-red-50";
      case "medium": return "border-l-yellow-500 bg-yellow-50";
      case "low": return "border-l-green-500 bg-green-50";
      default: return "border-l-gray-500 bg-gray-50";
    }
  };

  const handleCreateNews = () => {
    toast({
      title: "Novedad publicada",
      description: "La novedad ha sido publicada exitosamente.",
    });
    setNewNews({ title: "", content: "", type: "" });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Novedades</h2>
          <p className="text-muted-foreground">Mantente informado sobre las últimas noticias</p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Nueva Novedad
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Crear Nueva Novedad</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Título</Label>
                <Input
                  id="title"
                  value={newNews.title}
                  onChange={(e) => setNewNews({ ...newNews, title: e.target.value })}
                  placeholder="Título de la novedad"
                />
              </div>
              
              <div>
                <Label htmlFor="type">Tipo</Label>
                <Select value={newNews.type} onValueChange={(value) => setNewNews({ ...newNews, type: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona el tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="announcement">Anuncio</SelectItem>
                    <SelectItem value="maintenance">Mantenimiento</SelectItem>
                    <SelectItem value="meeting">Reunión</SelectItem>
                    <SelectItem value="info">Información</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="content">Contenido</Label>
                <Textarea
                  id="content"
                  value={newNews.content}
                  onChange={(e) => setNewNews({ ...newNews, content: e.target.value })}
                  placeholder="Describe la novedad en detalle..."
                  className="min-h-32"
                />
              </div>
              
              <Button onClick={handleCreateNews} className="w-full">
                Publicar Novedad
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-4">
        {news.map((item) => (
          <Card key={item.id} className={`border-l-4 ${getPriorityColor(item.priority)}`}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${getTypeColor(item.type)}`}>
                    {getTypeIcon(item.type)}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(item.date).toLocaleDateString()}
                    </CardDescription>
                  </div>
                </div>
                <Badge variant={item.priority === "high" ? "destructive" : item.priority === "medium" ? "default" : "secondary"}>
                  {item.priority === "high" ? "Alta" : item.priority === "medium" ? "Media" : "Baja"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {item.content}
              </p>
              <div className="flex items-center gap-2 mt-4">
                <Badge variant="outline" className={getTypeColor(item.type)}>
                  {item.type === "maintenance" ? "Mantenimiento" :
                   item.type === "announcement" ? "Anuncio" :
                   item.type === "meeting" ? "Reunión" : "Información"}
                </Badge>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <CheckCircle className="h-3 w-3" />
                  Leído por 45 residentes
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default NewsSection;