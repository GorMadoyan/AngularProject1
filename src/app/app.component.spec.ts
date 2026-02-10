import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [
        AppComponent
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should default to full admin access', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.selectedAccessLevel).toEqual('fullAdmin');
    expect(app.selectedOption.label).toContain('manage the platform');
  });

  it('should switch to manager-only permissions', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;

    app.selectedAccessLevel = 'managerOnly';

    expect(app.selectedOption.restrictedActions.length).toBeGreaterThan(0);
  });

  it('should render both access-level options', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const text = compiled.textContent ?? '';

    expect(text).toContain('Admin should manage the platform');
    expect(text).toContain('Admin has manager role only');
  });

  it('should save with fallback admin name', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;

    app.adminName = ' ';
    app.saveConfiguration();

    expect(app.savedConfiguration?.adminName).toEqual('Admin user');
  });
});
