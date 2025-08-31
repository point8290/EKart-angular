import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent {
  menuItems: Array<{ label: string; route: string; icon: string }> = [
    { label: 'Dashboard', route: '/dashboard', icon: 'dashboard' },
    { label: 'Products', route: '/products', icon: 'shopping_cart' },
    { label: 'Orders', route: '/orders', icon: 'receipt' },
    { label: 'Customers', route: '/customers', icon: 'people' },
    { label: 'Reports', route: '/reports', icon: 'bar_chart' },
    { label: 'Settings', route: '/settings', icon: 'settings' },
  ];
  closeSidenav(): void {
    // Optionally implement if you want to close from sidebar
  }
}
