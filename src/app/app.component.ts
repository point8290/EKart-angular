import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { SidenavService } from './shared/sidenav-service/sidenav.service';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements AfterViewInit {
  @ViewChild('sidenav') sidenav!: MatSidenav;
  private currentPageComponent: any;
  isLoggedIn = !!localStorage.getItem('token');
  constructor(private sidenavService: SidenavService) {}

  ngAfterViewInit(): void {
    this.sidenavService.setSidenav(this.sidenav);
  }

  onRouteActivate(componentRef: any) {
    this.currentPageComponent = componentRef;
  }

  onHeaderSearch(term: string) {
    if (
      this.currentPageComponent &&
      typeof this.currentPageComponent.onSearch === 'function'
    ) {
      this.currentPageComponent.onSearch(term);
    }
  }
}
