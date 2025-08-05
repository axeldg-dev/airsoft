import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, fromEvent } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { Theme, ThemeConfig } from '../models/theme.model';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly THEME_STORAGE_KEY = 'airsoft-theme';
  private readonly DEFAULT_THEME: Theme = 'auto';

  private currentTheme: Theme = this.DEFAULT_THEME;
  private themeSubject = new BehaviorSubject<Theme>(this.currentTheme);
  private systemPreferenceSubject = new BehaviorSubject<'light' | 'dark'>('light');

  constructor() {
    this.initializeTheme();
    this.listenToSystemPreferenceChanges();
  }

  getTheme(): Theme {
    return this.currentTheme;
  }

  getTheme$(): Observable<Theme> {
    return this.themeSubject.asObservable();
  }

  getEffectiveTheme$(): Observable<'light' | 'dark'> {
    return this.themeSubject.pipe(
      map(theme => this.resolveEffectiveTheme(theme))
    );
  }

  getThemeConfig$(): Observable<ThemeConfig> {
    return this.themeSubject.pipe(
      map(theme => ({
        theme,
        systemPreference: this.getSystemPreference(),
        effectiveTheme: this.resolveEffectiveTheme(theme)
      }))
    );
  }

  setTheme(theme: Theme): void {
    if (theme !== this.currentTheme) {
      this.currentTheme = theme;
      this.saveTheme(theme);
      this.themeSubject.next(theme);
      this.applyThemeToDocument(this.resolveEffectiveTheme(theme));
    }
  }

  toggleTheme(): void {
    const effectiveTheme = this.resolveEffectiveTheme(this.currentTheme);
    const newTheme: Theme = effectiveTheme === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
  }

  isDarkMode(): boolean {
    return this.resolveEffectiveTheme(this.currentTheme) === 'dark';
  }

  isLightMode(): boolean {
    return this.resolveEffectiveTheme(this.currentTheme) === 'light';
  }

  private initializeTheme(): void {
    const savedTheme = this.loadTheme();
    this.currentTheme = savedTheme;
    this.themeSubject.next(savedTheme);
    
    this.systemPreferenceSubject.next(this.getSystemPreference());
    this.applyThemeToDocument(this.resolveEffectiveTheme(savedTheme));
  }

  private listenToSystemPreferenceChanges(): void {
    if (typeof window !== 'undefined' && window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      
      fromEvent<MediaQueryListEvent>(mediaQuery, 'change')
        .pipe(
          startWith(mediaQuery),
          map(() => mediaQuery.matches ? 'dark' : 'light')
        )
        .subscribe(preference => {
          this.systemPreferenceSubject.next(preference);
          if (this.currentTheme === 'auto') {
            this.applyThemeToDocument(preference);
          }
        });
    }
  }

  private resolveEffectiveTheme(theme: Theme): 'light' | 'dark' {
    if (theme === 'auto') {
      return this.getSystemPreference();
    }
    return theme;
  }

  private getSystemPreference(): 'light' | 'dark' {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  }

  private applyThemeToDocument(theme: 'light' | 'dark'): void {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      root.classList.remove('light-theme', 'dark-theme');
      root.classList.add(`${theme}-theme`);
      root.setAttribute('data-theme', theme);
    }
  }

  private saveTheme(theme: Theme): void {
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem(this.THEME_STORAGE_KEY, theme);
      } catch (error) {
        console.warn('Failed to save theme preference:', error);
      }
    }
  }

  private loadTheme(): Theme {
    if (typeof localStorage !== 'undefined') {
      try {
        const savedTheme = localStorage.getItem(this.THEME_STORAGE_KEY) as Theme;
        if (savedTheme && ['light', 'dark', 'auto'].includes(savedTheme)) {
          return savedTheme;
        }
      } catch (error) {
        console.warn('Failed to load theme preference:', error);
      }
    }
    return this.DEFAULT_THEME;
  }
}