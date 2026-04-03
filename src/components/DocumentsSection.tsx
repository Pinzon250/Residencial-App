import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FileText, Upload, Download, Eye, Plus, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const DocumentsSection = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const { toast } = useToast();

  const documents = [
    {
      id: 1,
      name: "Comprobante Pago Junio 2024",
      type: "payment",
      date: "2024-06-15",
      size: "245 KB",
      status: "verified"
    },
    {
      id: 2,
      name: "Contrato de Arrendamiento",
      type: "contract",
      date: "2024-01-15",
      size: "1.2 MB",
      status: "active"
    },
    {
      id: 3,
      name: "Certificado de Paz y Salvo",
      type: "certificate",
      date: "2024-05-20",
      size: "180 KB",
      status: "active"
    },
    {
      id: 4,
      name: "Recibo Servicios Públicos Mayo",
      type: "receipt",
      date: "2024-05-31",
      size: "320 KB",
      status: "pending"
    },
    {
      id: 5,
      name: "Acta Asamblea General 2024",
      type: "meeting",
      date: "2024-03-25",
      size: "890 KB",
      status: "active"
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case "payment": return "bg-green-100 text-green-800";
      case "contract": return "bg-blue-100 text-blue-800";
      case "certificate": return "bg-purple-100 text-purple-800";
      case "receipt": return "bg-orange-100 text-orange-800";
      case "meeting": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified": return "bg-green-100 text-green-800";
      case "active": return "bg-blue-100 text-blue-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "expired": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeName = (type: string) => {
    switch (type) {
      case "payment": return "Pago";
      case "contract": return "Contrato";
      case "certificate": return "Certificado";
      case "receipt": return "Recibo";
      case "meeting": return "Acta";
      default: return "Documento";
    }
  };

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === "all" || doc.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const handleUpload = () => {
    toast({
      title: "Documento subido",
      description: "El documento ha sido subido exitosamente.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Documentos</h2>
          <p className="text-muted-foreground">Gestiona tus documentos y comprobantes</p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Subir Documento
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Subir Nuevo Documento</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="doc-name">Nombre del Documento</Label>
                <Input
                  id="doc-name"
                  placeholder="Ej: Comprobante de pago julio 2024"
                />
              </div>
              
              <div>
                <Label htmlFor="doc-type">Tipo de Documento</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona el tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="payment">Comprobante de Pago</SelectItem>
                    <SelectItem value="receipt">Recibo</SelectItem>
                    <SelectItem value="contract">Contrato</SelectItem>
                    <SelectItem value="certificate">Certificado</SelectItem>
                    <SelectItem value="other">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label>Archivo</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors cursor-pointer">
                  <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-lg font-medium text-gray-700 mb-2">
                    Arrastra tu archivo aquí o haz clic para seleccionar
                  </p>
                  <p className="text-sm text-gray-500">
                    PDF, JPG, PNG hasta 10MB
                  </p>
                </div>
              </div>
              
              <Button onClick={handleUpload} className="w-full">
                Subir Documento
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filtros y Búsqueda */}
      <div className="flex gap-4 items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar documentos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filtrar por tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los tipos</SelectItem>
            <SelectItem value="payment">Pagos</SelectItem>
            <SelectItem value="receipt">Recibos</SelectItem>
            <SelectItem value="contract">Contratos</SelectItem>
            <SelectItem value="certificate">Certificados</SelectItem>
            <SelectItem value="meeting">Actas</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Lista de Documentos */}
      <div className="grid grid-cols-1 gap-4">
        {filteredDocuments.map((doc) => (
          <Card key={doc.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <FileText className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg">{doc.name}</h3>
                    <div className="flex items-center gap-4 mt-1">
                      <Badge variant="outline" className={getTypeColor(doc.type)}>
                        {getTypeName(doc.type)}
                      </Badge>
                      <Badge variant="outline" className={getStatusColor(doc.status)}>
                        {doc.status === "verified" ? "Verificado" :
                         doc.status === "active" ? "Activo" :
                         doc.status === "pending" ? "Pendiente" : "Expirado"}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {new Date(doc.date).toLocaleDateString()} • {doc.size}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <Eye className="h-4 w-4" />
                    Ver
                  </Button>
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    Descargar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredDocuments.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No se encontraron documentos
            </h3>
            <p className="text-muted-foreground">
              {searchTerm ? "Intenta con otros términos de búsqueda" : "Sube tu primer documento para comenzar"}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default DocumentsSection;