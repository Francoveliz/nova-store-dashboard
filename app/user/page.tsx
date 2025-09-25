"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DashboardLayout } from "@/shared/components/dashboard-layout";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function UserPage() {
  const user = {
    name: "Admin",
    email: "admin@novastore.com",
    role: "Administrador",
    status: "Activo",
    lastLogin: "24 de Septiembre, 2025 - 14:35",
    preferences: {
      idioma: "Español",
      tema: "Claro",
      notificaciones: true,
    },
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Perfil de Usuario</h1>
          <p className="text-muted-foreground">
            Información personal del usuario logueado
          </p>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center space-x-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src="/admin-avatar.png" alt="Admin" />
              <AvatarFallback>AD</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle>{user.name}</CardTitle>
              <CardDescription>{user.email}</CardDescription>
              <Badge variant="outline" className="mt-2 text-xs">
                {user.role}
              </Badge>
            </div>
          </CardHeader>
          <Separator />
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <div>
              <p className="text-sm text-muted-foreground">Estado</p>
              <p className="text-base font-medium">{user.status}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Último ingreso</p>
              <p className="text-base font-medium">{user.lastLogin}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Idioma</p>
              <p className="text-base font-medium">{user.preferences.idioma}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Tema</p>
              <p className="text-base font-medium">{user.preferences.tema}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Notificaciones</p>
              <p className="text-base font-medium">
                {user.preferences.notificaciones ? "Activadas" : "Desactivadas"}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
