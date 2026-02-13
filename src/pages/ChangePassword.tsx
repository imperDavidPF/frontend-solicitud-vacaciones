import { Building2, Eye, EyeOff, KeyRound, ShieldCheck } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../Components/ui/card"
import { Label } from "../Components/ui/label"
import { Input } from "../Components/ui/input"
import { Button } from "../Components/ui/button"
import { useState } from "react"



export const ChangePassword = () => {

    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);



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
                            Cambiar contraseña
                        </CardTitle>
                        <CardDescription className="mt-2">
                            Tu contraseña actual es tu numero de empleado. Es necesario cambiarla para poder accerder.
                        </CardDescription>
                    </div>
                </CardHeader>

                <CardContent className="space-y-6">

                    <div className="space-y-2">
                        <Label htmlFor="newPassword">Nueva contraseña:</Label>  
                        <div className="relative">
                            <Input
                                id="newPassword"
                                type={showNew ? 'text' : 'password'}
                                placeholder="Minimo 6 caracteres"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                            />

                            <button
                                type="button"
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-mutted-foreground hover:text"
                                onClick={() => setShowNew(!showNew)}
                            >
                                {showNew ? <EyeOff className="w-4 h-4 "/> : <Eye className="w-4 h-4"/>}
                            </button>
                        </div>

                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="confirmPassword">Confirmar contraseña</Label>
                        <div className="relative">
                            <Input
                                id="confirm-password"
                                type={showConfirm ? 'text' : 'password'}
                                placeholder="Minimo 6 caracteres"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />

                            <button
                                type="button"
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-mutted-foreground  hover:text-foreground"
                                onClick={() => setShowConfirm(!showConfirm)}
                            >
                                {showConfirm ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}
                            </button>
                        </div>
                    </div>

                    

                    <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/80">
                        Guardar contraseña
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
