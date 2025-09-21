import { Component, Output, EventEmitter } from '@angular/core';
import { SidenavService } from '../shared/sidenav-service/sidenav.service';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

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
  showSearch: boolean = true;

  constructor(private sidenavService: SidenavService, private router: Router) {
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => {
        this.updateSearchVisibility();
      });
    this.updateSearchVisibility();
  }

  updateSearchVisibility() {
    // Show search only on home route ("/"), hide on others (e.g. /items/:id)
    const url = this.router.url;
    this.showSearch = url === '/' || url === '';
  }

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
