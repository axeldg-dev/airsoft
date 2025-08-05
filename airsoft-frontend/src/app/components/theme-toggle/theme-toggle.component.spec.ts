import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ThemeToggleComponent } from './theme-toggle.component';
import { ThemeService } from '../../services/theme.service';
import { BehaviorSubject } from 'rxjs';
import { ThemeConfig } from '../../models/theme.model';

describe('ThemeToggleComponent', () => {
  let component: ThemeToggleComponent;
  let fixture: ComponentFixture<ThemeToggleComponent>;
  let mockThemeService: jasmine.SpyObj<ThemeService>;
  let themeConfigSubject: BehaviorSubject<ThemeConfig>;

  beforeEach(async () => {
    const mockConfig: ThemeConfig = {
      theme: 'light',
      systemPreference: 'light',
      effectiveTheme: 'light'
    };

    themeConfigSubject = new BehaviorSubject<ThemeConfig>(mockConfig);
    
    mockThemeService = jasmine.createSpyObj('ThemeService', ['setTheme'], {
      getThemeConfig$: () => themeConfigSubject.asObservable()
    });

    await TestBed.configureTestingModule({
      imports: [ThemeToggleComponent],
      providers: [
        { provide: ThemeService, useValue: mockThemeService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ThemeToggleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set theme when setTheme is called', () => {
    component.setTheme('dark');
    expect(mockThemeService.setTheme).toHaveBeenCalledWith('dark');
  });

  it('should return correct theme icon for light mode', () => {
    component.themeConfig = {
      theme: 'light',
      systemPreference: 'light',
      effectiveTheme: 'light'
    };
    expect(component.getThemeIcon()).toBe('light_mode');
  });

  it('should return correct theme icon for dark mode', () => {
    component.themeConfig = {
      theme: 'dark',
      systemPreference: 'dark',
      effectiveTheme: 'dark'
    };
    expect(component.getThemeIcon()).toBe('dark_mode');
  });

  it('should return correct tooltip text for auto mode', () => {
    component.themeConfig = {
      theme: 'auto',
      systemPreference: 'dark',
      effectiveTheme: 'dark'
    };
    expect(component.getTooltipText()).toBe('Auto (dark)');
  });
});