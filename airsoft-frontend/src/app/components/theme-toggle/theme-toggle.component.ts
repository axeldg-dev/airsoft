import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatMenuModule } from '@angular/material/menu';
import { Subject, takeUntil } from 'rxjs';
import { ThemeService } from '../../services/theme.service';
import { Theme, ThemeConfig } from '../../models/theme.model';

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    MatSlideToggleModule,
    MatMenuModule
  ],
  template: `
    <div class="theme-toggle-container">
      <button
        mat-icon-button
        [matMenuTriggerFor]="themeMenu"
        [matTooltip]="getTooltipText()"
        class="theme-toggle-button"
        aria-label="Toggle theme">
        <mat-icon>{{ getThemeIcon() }}</mat-icon>
      </button>

      <mat-menu #themeMenu="matMenu" class="theme-menu">
        <button 
          mat-menu-item 
          (click)="setTheme('light')"
          [class.active]="themeConfig?.theme === 'light'">
          <mat-icon>light_mode</mat-icon>
          <span>Light</span>
        </button>
        <button 
          mat-menu-item 
          (click)="setTheme('dark')"
          [class.active]="themeConfig?.theme === 'dark'">
          <mat-icon>dark_mode</mat-icon>
          <span>Dark</span>
        </button>
        <button 
          mat-menu-item 
          (click)="setTheme('auto')"
          [class.active]="themeConfig?.theme === 'auto'">
          <mat-icon>brightness_auto</mat-icon>
          <span>Auto</span>
        </button>
      </mat-menu>
    </div>
  `,
  styleUrl: './theme-toggle.component.css'
})
export class ThemeToggleComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  themeConfig: ThemeConfig | null = null;

  constructor(private themeService: ThemeService) {}

  ngOnInit(): void {
    this.themeService.getThemeConfig$()
      .pipe(takeUntil(this.destroy$))
      .subscribe(config => {
        this.themeConfig = config;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  setTheme(theme: Theme): void {
    this.themeService.setTheme(theme);
  }

  getThemeIcon(): string {
    if (!this.themeConfig) return 'brightness_auto';
    
    switch (this.themeConfig.theme) {
      case 'light':
        return 'light_mode';
      case 'dark':
        return 'dark_mode';
      case 'auto':
        return this.themeConfig.effectiveTheme === 'dark' ? 'dark_mode' : 'light_mode';
      default:
        return 'brightness_auto';
    }
  }

  getTooltipText(): string {
    if (!this.themeConfig) return 'Theme settings';
    
    switch (this.themeConfig.theme) {
      case 'light':
        return 'Light mode';
      case 'dark':
        return 'Dark mode';
      case 'auto':
        return `Auto (${this.themeConfig.effectiveTheme})`;
      default:
        return 'Theme settings';
    }
  }
}