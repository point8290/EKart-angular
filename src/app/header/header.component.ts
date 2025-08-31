import { Component, Output, EventEmitter } from '@angular/core';
import { SidenavService } from '../shared/sidenav-service/sidenav.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  searchTerm: string = '';
  @Output() search: EventEmitter<string> = new EventEmitter<string>();
  isUserMenuOpen: boolean = false;
  userName: string = 'John Doe';

  constructor(private sidenavService: SidenavService) {}

  toggleSidenav() {
    this.sidenavService.toggle();
  }

  onSearchChange() {
    this.search.emit(this.searchTerm);
  }

  toggleUserMenu(): void {
    this.isUserMenuOpen = !this.isUserMenuOpen;
  }
  logout(): void {
    // Implement logout functionality
  }
}
