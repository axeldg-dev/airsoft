import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {MatBadgeModule} from '@angular/material/badge';
import {HeaderComponent} from '../header/header.component';

@Component({
  selector: 'app-main-layout',
  imports: [
    MatIconModule,
    RouterOutlet,
    MatBadgeModule,
    HeaderComponent,
  ],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css'
})
export class MainLayoutComponent {
}
