import { Component, Input, OnInit } from '@angular/core';
import {CommonModule} from '@angular/common';
import { TagModule } from 'primeng/tag';


@Component({
  selector: 'app-cards',
  imports: [
    CommonModule,
    TagModule
  ],
  templateUrl: './cards.component.html',
  styleUrl: './cards.component.css'
})
export class CardsComponent implements OnInit {

  @Input() cards: any[] = [];

  constructor() { }

  ngOnInit(): void {
  }

  protected readonly console = console;
}
