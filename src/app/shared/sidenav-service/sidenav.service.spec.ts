import { TestBed } from '@angular/core/testing';
import { SidenavService } from './sidenav.service';
describe('SidenavService', () => {
  let service: SidenavService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SidenavService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should set sidenav', () => {
    const sidenavMock: any = {
      toggle: () => {},
      open: () => {},
      close: () => {},
    };
    service.setSidenav(sidenavMock);
    expect((service as any).sidenav).toBe(sidenavMock);
  });

  it('should call toggle/open/close if sidenav is set', () => {
    const sidenavMock = {
      toggle: jasmine.createSpy('toggle'),
      open: jasmine.createSpy('open'),
      close: jasmine.createSpy('close'),
    };
    service.setSidenav(sidenavMock as any);
    service.toggle();
    service.open();
    service.close();
    expect(sidenavMock.toggle).toHaveBeenCalled();
    expect(sidenavMock.open).toHaveBeenCalled();
    expect(sidenavMock.close).toHaveBeenCalled();
  });

  it('should not throw if sidenav is not set', () => {
    expect(() => service.toggle()).not.toThrow();
    expect(() => service.open()).not.toThrow();
    expect(() => service.close()).not.toThrow();
  });
});
