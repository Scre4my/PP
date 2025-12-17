import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Store,
  Settings,
  Shield,
  BarChart3,
  LogOut,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

const menuItems = [
  { href: "/superadmin", label: "Дашборд", icon: LayoutDashboard },
  { href: "/superadmin/stores", label: "Магазины", icon: Store },
  { href: "/superadmin/analytics", label: "Аналитика", icon: BarChart3 },
];

export function SuperAdminSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Link href="/superadmin">
          <div className="flex items-center gap-2 font-semibold text-lg cursor-pointer">
            <Shield className="h-6 w-6 text-primary" />
            <span>Суперадмин</span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Платформа</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.href}
                  >
                    <Link href={item.href}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Система</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/superadmin/settings">
                    <Settings className="h-4 w-4" />
                    <span>Настройки</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <Link href="/">
          <Button variant="outline" className="w-full" data-testid="button-exit-superadmin">
            <LogOut className="h-4 w-4 mr-2" />
            Выход
          </Button>
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
}
