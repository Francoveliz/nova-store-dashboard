import { LayoutDashboard, Users, ShoppingCart, TrendingUp, FileText, Settings, User } from "lucide-react"

export const NAVIGATION_ITEMS = [
  {
    title: "Overview",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Ventas",
    href: "/sales",
    icon: TrendingUp,
  },
  {
    title: "Clientes",
    href: "/customers",
    icon: Users,
  },
  {
    title: "Pedidos",
    href: "/orders",
    icon: ShoppingCart,
  },
  {
    title: "Reportes",
    href: "/reports",
    icon: FileText,
  },
  {
    title: "Perfil",
    href: "/user",
    icon: User,
  },
  {
    title: "Configuración",
    href: "/settings",
    icon: Settings,
  },
]
