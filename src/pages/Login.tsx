import { Building2, KeyRound } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../Components/ui/card"
import { Label } from "../Components/ui/label"
import { Input } from "../Components/ui/input"
import { useState } from "react"
import { Button } from "../Components/ui/button"



export const Login = () => {

    const [employeNumber, setEmployeNumber ] = useState("")
    const [employePassword, setEmployePassword] = useState("")
    
    return (
        <div className="min-h-screen  bg-[url('/public/vacationImage.jpg')] bg-cover  bg-center bg-no-repeat  flex items-center justify-center p-4 relative ">
            <div className="absolute inset-0 bg-black/50"/>
            <Card className="w-full max-w-md relative z-10 bg-white/10 backdrop-blur-md border border-white/20 shadow-lg rounded-xl">
                <CardHeader className="text-center space-y-4">
                    <div className="mx-auto w-20 h-20 h-rounded-2xl bg-accent/20 flex items-center justify-center rounded-4xl">
                        <img src="../public/imgLogotipo.png"/>
                    </div>  
                    <div>
                        <CardTitle className="text-2xl font-bold tracking-tight">
                            Solicitud de Vacaciones Imperquimia
                        </CardTitle>
                        <CardDescription className="mt-2">
                            Ingresa con tu numero de empleado que contiene 8 digitos
                        </CardDescription>
                    </div>
                </CardHeader>

                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="employee-number">Numero de empleado</Label>
                        <div className="relative">
                            <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"/>
                            <Input
                                id="employee-number"
                                placeholder="48274957"
                                value={employeNumber}
                                className="pl-10"
                                onChange={(e) => setEmployeNumber(e.target.value)}
                            
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Contraseña</Label>
                        <Input
                            id="password"
                            type="password"
                            placeholder="Ingrese su contraseña"
                            value={employePassword}
                            onChange={(e) => setEmployePassword(e.target.value)}
                        />
                        <p>Si es tu primer ingreso, deja este campo vacío o usa tu número de empleado</p>
                    </div>

                    <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/80">
                        Ingresar 
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
