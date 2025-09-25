"use client"

import { Search, Bell, User, Moon, Sun, Monitor, Menu, ShoppingCart, AlertTriangle, PackageCheck, Settings, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { useTheme } from "next-themes"
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { Sidebar } from "./sidebar"
import clsx from "clsx"
import { useRouter } from "next/navigation";

type NotificationType = "order" | "stock" | "shipping";

const notifications = [
  {
    id: 1,
    type: "order" as NotificationType,
    title: "Nueva orden #5678",
    description: "Juan Pérez compró 3 productos.",
    time: "hace 2 minutos",
  },
  {
    id: 2,
    type: "stock" as NotificationType,
    title: "Stock bajo: Camiseta Negra",
    description: "Quedan solo 5 unidades en inventario.",
    time: "hace 10 minutos",
  },
  {
    id: 3,
    type: "shipping" as NotificationType,
    title: "Orden #5677 enviada",
    description: "El pedido de Ana fue marcado como enviado.",
    time: "hace 1 hora",
  },
];

const getIcon = (type: NotificationType) => {
  const iconClasses = "h-4 w-4 text-muted-foreground";
  switch (type) {
    case "order":
      return <ShoppingCart className={iconClasses} />;
    case "stock":
      return <AlertTriangle className={clsx(iconClasses, "text-yellow-500")} />;
    case "shipping":
      return <PackageCheck className={iconClasses} />;
    default:
      return null;
  }
};

export function Navbar() {
  const { setTheme, theme } = useTheme()
  const router = useRouter();

  return (
    <header className="flex h-16 items-center justify-between lg:justify-end border-b border-border bg-background px-6 z-50">

      <Drawer direction="left">
        <DrawerTrigger asChild>
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="h-6 w-6" />
          </Button>
        </DrawerTrigger>
        <DrawerContent className="lg:hidden p-0 max-w-fit">
          <Sidebar />
        </DrawerContent>
      </Drawer>
      {/* Right side */}
      <div className="flex items-center gap-4 ">
        {/* Theme Toggle */}
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button variant="ghost" size="icon">
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setTheme("light")}>
              <Sun className="mr-2 h-4 w-4" />
              <span>Claro</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("dark")}>
              <Moon className="mr-2 h-4 w-4" />
              <span>Oscuro</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("system")}>
              <Monitor className="mr-2 h-4 w-4" />
              <span>Sistema</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger >
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-4 w-4" />
              {notifications.length > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs">
                  {notifications.length}
                </Badge>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-96 max-w-[calc(100vw-32px)] mx-4 ">

            <DropdownMenuLabel className="text-sm font-semibold">
              Notificaciones
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {notifications.map((n) => (
              <DropdownMenuItem
                key={n.id}
                className="flex items-start gap-3 py-3 hover:bg-muted/50 cursor-pointer"
              >
                <div className="mt-1">{getIcon(n.type)}</div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{n.title}</span>
                  <span className="text-xs text-muted-foreground">{n.description}</span>
                  <span className="text-[10px] text-muted-foreground mt-1">{n.time}</span>
                </div>
              </DropdownMenuItem>
            ))}
            {notifications.length === 0 && (
              <DropdownMenuItem className="text-sm text-muted-foreground">
                Sin notificaciones
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button variant="ghost" className="relative h-8 w-8 rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/admin-avatar.png" alt="Admin" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">Admin</p>
                <p className="text-xs leading-none text-muted-foreground">admin@novastore.com</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push("/user")}>
              <User className="mr-2 h-4 w-4" />
              <span>Perfil</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push("/settings")}>
              <Settings className="mr-2 h-4 w-4" />
              <span>Configuración</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Cerrar sesión</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
