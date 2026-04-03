import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CreditCard, DollarSign, Calendar, FileText, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const PaymentSection = () => {
  const [paymentType, setPaymentType] = useState("");
  const [amount, setAmount] = useState("");
  const { toast } = useToast();

  const handlePayment = () => {
    toast({
      title: "Pago procesado",
      description: "Tu pago ha sido registrado exitosamente.",
    });
  };

  const pendingPayments = [
    {
      id: 1,
      type: "Administración",
      amount: 184500,
      dueDate: "2024-07-15",
      status: "pending"
    },
    {
      id: 2,
      type: "Parqueadero",
      amount: 45000,
      dueDate: "2024-07-15",
      status: "pending"
    }
  ];

  const paymentHistory = [
    {
      id: 1,
      type: "Administración",
      amount: 184500,
      date: "2024-06-15",
      status: "paid",
      reference: "PAY-001234"
    },
    {
      id: 2,
      type: "Parqueadero",
      amount: 45000,
      date: "2024-06-15",
      status: "paid",
      reference: "PAY-001235"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Realizar Pago */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Realizar Pago
            </CardTitle>
            <CardDescription>
              Realiza tus pagos de administración y parqueadero
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="payment-type">Tipo de Pago</Label>
              <Select value={paymentType} onValueChange={setPaymentType}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona el tipo de pago" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="administration">Administración</SelectItem>
                  <SelectItem value="parking">Parqueadero</SelectItem>
                  <SelectItem value="both">Ambos</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="amount">Monto</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="amount"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="reference">Referencia de Pago</Label>
              <Input
                id="reference"
                placeholder="Número de referencia o comprobante"
              />
            </div>

            <div>
              <Label>Subir Comprobante</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors cursor-pointer">
                <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                <p className="text-sm text-gray-600">
                  Haz clic para subir o arrastra tu comprobante aquí
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  PDF, JPG, PNG hasta 10MB
                </p>
              </div>
            </div>

            <Button onClick={handlePayment} className="w-full">
              Procesar Pago
            </Button>
          </CardContent>
        </Card>

        {/* Pagos Pendientes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Pagos Pendientes
            </CardTitle>
            <CardDescription>
              Revisa tus pagos por vencer
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingPayments.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">{payment.type}</p>
                    <p className="text-sm text-muted-foreground">
                      Vence: {new Date(payment.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">${payment.amount.toLocaleString()}</p>
                    <Badge variant="outline" className="text-orange-600 border-orange-600">
                      Pendiente
                    </Badge>
                  </div>
                </div>
              ))}
              
              <Separator />
              
              <div className="flex justify-between items-center font-bold text-lg">
                <span>Total Pendiente:</span>
                <span className="text-orange-600">
                  ${pendingPayments.reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Historial de Pagos */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Historial de Pagos
          </CardTitle>
          <CardDescription>
            Revisa tus pagos realizados
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {paymentHistory.map((payment) => (
              <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg bg-green-50">
                <div>
                  <p className="font-medium">{payment.type}</p>
                  <p className="text-sm text-muted-foreground">
                    Fecha: {new Date(payment.date).toLocaleDateString()}
                  </p>
                  <p className="text-xs text-gray-500">
                    Ref: {payment.reference}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold">${payment.amount.toLocaleString()}</p>
                  <Badge variant="default" className="bg-green-600 hover:bg-green-700">
                    Pagado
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

export default PaymentSection;