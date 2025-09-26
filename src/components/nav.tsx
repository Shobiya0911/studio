'use client';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Box,
  Beaker,
  Truck,
  Warehouse,
  Bell,
} from 'lucide-react';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/storage', label: 'Storage Mgmt', icon: Box },
  { href: '/quality-assessment', label: 'Quality Assessment', icon: Beaker },
  { href: '/distribution', label: 'Distribution', icon: Truck },
  { href: '/inventory', label: 'Inventory', icon: Warehouse },
  { href: '/notifications', label: 'Notifications', icon: Bell },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="p-2">
      <SidebarMenu>
        {navItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Link href={item.href} passHref legacyBehavior>
              <SidebarMenuButton
                isActive={pathname === item.href}
                tooltip={{children: item.label, side:'right'}}
              >
                <item.icon />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </nav>
  );
}
