import { useNavigate } from "react-router"
import { Button } from "../Components/ui/button"
import { ArrowLeft, Building2, CalendarDays, CheckCircle2, Clock, MessageSquare, XCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../Components/ui/tabs";
import { Card, CardContent } from "../Components/ui/card";
import { useState } from "react";
import { cn } from "../lib/utils";

type RequestStatus = "pendiente" | "aprobada" | "rechazada"

type VacationRequest = {
  id: string;
  dates: string[],
  requestDate: string;
  status: string;
  comments: string;
  rejectionReason?: string;
}

const statusConfig: Record<RequestStatus, { label: string; icon: any; color: string; bgColor: string }> = {
  pendiente: { label: "Pendiente", icon: Clock, color: "text-[hsl(var(--warning))]", bgColor: "bg-[hsl(var(--warning))]/10" },
  aprobada: { label: "Aprobada", icon: CheckCircle2, color: "text-[hsl(var(--success))]", bgColor: "bg-[hsl(var(--success))]/10" },
  rechazada: { label: "Rechazada", icon: XCircle, color: "text-destructive", bgColor: "bg-destructive/10" },
};

// Mock history data
const mockRequests: VacationRequest[] = [
  {
    id: "1",
    dates: ["12/01/2026", "13/01/2026", "14/01/2026"],
    requestDate: "05/01/2026",
    status: "aprobada",
    comments: "Vacaciones familiares",
  },
  {
    id: "2",
    dates: ["20/03/2026", "21/03/2026"],
    requestDate: "01/03/2026",
    status: "rechazada",
    comments: "Asuntos personales",
    rejectionReason: "La fecha coincide con cierre de proyecto. Se sugiere reprogramar para la semana siguiente.",
  },
  {
    id: "3",
    dates: ["15/02/2026", "16/02/2026", "17/02/2026", "18/02/2026"],
    requestDate: "10/02/2026",
    status: "pendiente",
    comments: "Viaje personal programado",
  },
];

export const Historial = () => {
  const navigate = useNavigate();
  
  // Type Guard para verificar si un status es válido
  const isValidStatus = (status: string): status is RequestStatus => {
    return ["pendiente", "aprobada", "rechazada"].includes(status);
  };
  
  const filterByStatus = (status?: RequestStatus) => 
    status ? mockRequests.filter((r) => r.status === status) : mockRequests;
    
  const [selectedRequest, setSelectedRequest] = useState<VacationRequest | null>(null)
  
  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 bg-[url('/public/gox9.jpg')] bg-cover bg-center bg-no-repeat">
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      
      <div className="relative z-10">
        <header className="border-b border-border backdrop-blur-sm sticky top-0 z-10">
          <div className="px-4 py-3 flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate('/home')}>
              <ArrowLeft className="w-4 h-4 text-accent"/>
            </Button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-accent"/>
              </div>

              <div>
                <h1 className="text-sm font-bold text-white">Historial de Solicitudes</h1>
                <p className="text-xs text-gray-300">Vacaciones</p>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto px-4 py-8 max-w-3xl">
          <Tabs defaultValue="todas" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-transparent">
              <TabsTrigger 
                value="todas" 
                className="data-[state=active]:bg-white data-[state=inactive]:bg-transparent data-[state=active]:text-black data-[state=inactive]:text-white border-0"
              >
                Todas ({mockRequests.length})
              </TabsTrigger>

              <TabsTrigger 
                value="aprobada" 
                className="data-[state=active]:bg-white data-[state=inactive]:bg-transparent data-[state=active]:text-black data-[state=inactive]:text-white border-0"
              >
                Aprobadas ({filterByStatus("aprobada").length})
              </TabsTrigger>

              <TabsTrigger 
                value="pendiente" 
                className="data-[state=active]:bg-white data-[state=inactive]:bg-transparent data-[state=active]:text-black data-[state=inactive]:text-white border-0"
              >
                Pendientes ({filterByStatus("pendiente").length})
              </TabsTrigger>

              <TabsTrigger 
                value="rechazada" 
                className="data-[state=active]:bg-white data-[state=inactive]:bg-transparent data-[state=active]:text-black data-[state=inactive]:text-white border-0"
              >
                Rechazada ({filterByStatus("rechazada").length})
              </TabsTrigger>
            </TabsList>

            {(["todas", "pendiente", "aprobada", "rechazada"] as const).map((tab) => (
              <TabsContent
                key={tab}
                value={tab}
                className="space-y-4"
              >
                {filterByStatus(tab === "todas" ? undefined : tab as RequestStatus).length === 0 ? (
                  <div className="text-center py-12">
                    <CalendarDays className="w-12 h-12 mx-auto mb-3 text-gray-400"/>
                    <p className="text-gray-300">No hay solicitudes en esta categoría</p>
                  </div>
                ) : (
                  filterByStatus(tab === "todas" ? undefined : tab as RequestStatus).map((req) => {
                    // Verificamos si el status es válido antes de usarlo
                    if (!isValidStatus(req.status)) {
                      console.warn(`Status inválido: ${req.status} para la solicitud ${req.id}`);
                      return null;
                    }
                    
                    const config = statusConfig[req.status];
                    const StatusIcon = config.icon;
                    
                    return (
                      <Card
                        key={req.id}
                        className="border border-gray-700 bg-gray-800/95 cursor-pointer hover:bg-gray-800 transition-colors"
                        onClick={() => setSelectedRequest(req)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="space-y-2 flex-1">
                              <div className="flex items-center gap-2">
                                <CalendarDays className="w-4 h-4 text-gray-400"/>
                                <span className="text-sm font-medium text-white">
                                  {req.dates.join(" - ")}
                                </span>
                              </div>

                              <p className="text-xs text-gray-400">
                                Solicitado el {req.requestDate} • {req.dates.length} {req.dates.length === 1 ? "día" : "días"}
                              </p>
                              
                              {req.comments && (
                                <div className="flex items-start gap-2 mt-2">
                                  <MessageSquare className="w-3.5 h-3.5 text-gray-400 mt-0.5 flex-shrink-0"/>
                                  <p className="text-sm text-gray-200">{req.comments}</p>
                                </div>
                              )}

                              {req.rejectionReason && req.status === "rechazada" && (
                                <div className="mt-2 p-2 bg-red-900/20 rounded-md border border-red-900/30">
                                  <p className="text-xs text-red-400">
                                    <span className="font-semibold">Motivo:</span> {req.rejectionReason}
                                  </p>
                                </div>
                              )}
                            </div>

                            <div className={cn(
                              "shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium",
                              config.bgColor,
                              config.color
                            )}>
                              <StatusIcon className="w-3.5 h-3.5"/>
                              {config.label}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })
                )}
              </TabsContent>
            ))}
          </Tabs>
        </main>
      </div>
    </div>
  )
}