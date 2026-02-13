import { AlertCircle, Briefcase, Building2, CalendarCheck, CalendarDays, Group, History, Icon, LogOut, Mail, Send, User } from "lucide-react";
import { Button } from "../Components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../Components/ui/card";
import { cn } from "../lib/utils";
import { Calendar } from "../Components/ui/calendar";
import { useState } from "react";
import { es } from "date-fns/locale";
import { Badge } from "../Components/ui/badge";
import { format } from "date-fns";
import { Textarea } from "../Components/ui/textarea";
import { useNavigate } from "react-router";


type infoEmploye = {
    name: string;
    puesto: string;
    departamento: string;
    jefe_directo: string;
    correo_electronico: string;
    razon_social: string;
    dias_disponibles: number;
    dias_ocupados: number;
    fecha_vacaciones_disponibles: string;
    fecha_vacaciones_caducidad: string;
}

const mockEmployee:infoEmploye = {
    name: "Cesar Jardines Castillo",
    puesto: "Soporte técnico y redes",
    departamento: 'TI',
    jefe_directo: "Alberto Trejo casillas", 
    correo_electronico: "atrejo@imperquimia.com.mx",
    razon_social: 'LEMMA',
    dias_disponibles: 8,
    dias_ocupados: 2,
    fecha_vacaciones_disponibles: '27-11-2020',
    fecha_vacaciones_caducidad: '18-10-2026'
}

export const Home = () => {

    const navigate = useNavigate();
    const [selectedDates, setSelectedDates] = useState<Date[]>([])
    const [comments, setComments] = useState("");
    const diasPorDisfrutar = mockEmployee.dias_disponibles - mockEmployee.dias_ocupados;

    const handleLogout = () => {
        navigate('/login')
    }

  return (
    <div className="min-h-screen relative">
    <div className="absolute inset-0 bg-[url('/public/gox9.jpg')] bg-cover bg-center bg-no-repeat">
        <div className="absolute inset-0 bg-black/40"></div>
    </div>
    <div className="relative z-10 min-h-screen">
        <div className="">
            <header className="border-b border-border flex  backdrop-blur-sm sticky ">
                <div className="container mx-auto px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                            <Building2 className="w-5 h-5 text-accent"/>
                        </div>
                        <div>
                            <h1 className="text-sm font-bold text-white"> Bienvenido {mockEmployee.name} al </h1>
                            <p className="text-xs  text-white">al portal de solicitud de vacaciones</p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <Button 
                        size="sm"
                        className="gap-2 bg-transparent"
                        onClick={() => navigate('/historial')}
                    >
                        <History className="w-4 h-4 text-accent"/>
                        <span className="hidden sm:inline  text-accent  ">Historial</span>
                    </Button>
                    <Button 
                        className="bg-transparent"  
                        size="icon"
                        onClick={() => handleLogout()}
                    >
                        <LogOut 
                            className="w-4 h-4"
                        
                        />
                    </Button>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 max-w-5xl space-y-8">
                <Card className="border-border-/50  bg-white/10 backdrop-blur-md border border-white/20 shadow-lg ">
                    <CardHeader className="flex items-center gap-2 text-lg">
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <User className="w-5 h-5 text-accent"/>
                            Información del Empleado
                        </CardTitle>
                    </CardHeader>

                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            <InfoItem icon={User} label="Nombre" value={`${mockEmployee.name}`}/>
                            <InfoItem icon={Briefcase} label="Puesto" value={`${mockEmployee.puesto}`}/>
                            <InfoItem icon={Building2} label="Departamento" value={`${mockEmployee.departamento}`}/>
                            <InfoItem icon={User} label="Jefe Directo" value={`${mockEmployee.jefe_directo}`}/>
                            <InfoItem icon={Mail} label="Email" value={`${mockEmployee.correo_electronico}`}/>
                            <InfoItem icon={Group} label="Razon Social" value={`${mockEmployee.razon_social}`}/>
                        </div>

                        <div className="mt-6 grid grid-cols-3 gap-4">
                            <DayStat
                                icon={CalendarDays}
                                label="Dias por disfrutar"
                                value={mockEmployee.dias_disponibles}
                                color="text-accent"
                                bgColor="bg-accent/10"
                            />
                            <DayStat
                                icon={CalendarCheck}
                                label="Dias disfrutados"
                                value={mockEmployee.dias_ocupados}
                                color="text-accent"
                                bgColor="bg-accent/10"
                            />
                            <DayStat
                                icon={CalendarCheck}
                                label="Dias disponibles"
                                value={diasPorDisfrutar}
                                color={diasPorDisfrutar <= 0 ? "text-[#FF0000]" : "text-[#9AE630]" }
                                bgColor="bg-accent/10"
                            />
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-4">
                            <InfoItem icon={CalendarCheck} label="Disponibles a partir del" value={`${mockEmployee.fecha_vacaciones_disponibles}`}/>
                            <InfoItem icon={CalendarCheck} label="Caducan el " value={`${mockEmployee.fecha_vacaciones_caducidad}`}/>
                       
                        </div>

                        

                        {
                            diasPorDisfrutar <= 0 && (
                                <div className="mt-4 flex items-center gap-2 p-3 rounded-lg bg-destructive/20 border border-destructive/20 text-destructive text-sm">
                                    <AlertCircle className="w-4 h-4 shrink-0"/>
                                    No tienes días de vacaciones disponibles
                                </div>
                        )}
                    </CardContent>
                </Card>

                <Card className="border-border/50 bg-accent/10">
                    <CardHeader className="pb-4">
                        <CardTitle className="flex gap-5">
                            <Send className="w-5 h-5 text-accent"/> 
                            Solicitar vacaciones
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <label className="text-sm font-medium mb-3 block">
                                Selecciona los dias a solicitar
                            </label>
                            <div className="flex justify-center">
                                <Calendar
                                    mode="multiple"
                                    selected={selectedDates}
                                    onSelect={(dates) => setSelectedDates(dates || [])}
                                    className="p-3 pointer-events-auto rounded-lg border border-border bg-popover"
                                    locale={es}

                                />
                            </div>

                            {
                                selectedDates.length > 0 && (
                                    <div className="mt-3 flex  flex-wrap gap-2">
                                        <span className="text sm text-mutted-foreground">Dias Seleccionados:</span>
                                        {[...selectedDates].sort((a, b) => a.getTime() - b.getTime()).map((d, i) =>(
                                            <Badge key={i} variant="secondary" className="text-xs">
                                                {format(d, 'dd/MM/yyyy')}
                                                
                                            </Badge>
                                        ))}
                                    </div>
                                )
                            }
                        </div>

                        <div>
                            <label className="text-sm font-medium mb-2 block">
                                Comentarios
                            </label>
                            
                            <Textarea
                                placeholder="Escribe tus comenarios o razón de la solicitud"
                                value={comments}
                                onChange={(e) => setComments(e.target.value)}
                                rows={4}
                            /> 
                        </div>

                        <Button
                            disabled={selectedDates.length === 0}
                            className="w-full bg-accent text-accent-foreground hover:bg-accent/80 gap-2"
                            size="lg"
                        >
                            <Send className="w-4 h-4 "/>
                            Enviar Solicitud ({selectedDates.length} dia{selectedDates.length !== 1 ? "s" : ""})
                        </Button>
                    </CardContent>
                </Card>
                
                


            </main>
        </div>
    </div>
    </div>

  )
}


const InfoItem = ({icon: Icon, label, value} : {icon: any; label: string; value: string}) => (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-accent/10">
        <Icon className="w-4 h-4 text-mutted-foreground mt-0.5 shrink-0"/>
        <div className="min-w-0">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="text-sm font-medium truncate">{value}</p>
        </div>
    </div>
)

const DayStat = ({
    icon: Icon, label, value, color, bgColor
}: { icon: any; label: string; value: number; color: string; bgColor: string}) => (
    <div className={cn("flex flex-col items-center gap-2 p-4 rounded-xl", bgColor)}>
        <Icon className={cn("w-5 h-5", color)}/>
        <span className={cn("text-3xl font-bold", color)}>{value}</span>
        <span className={cn("text-3xl font-bold", label)}>{label}</span>

    </div>
)