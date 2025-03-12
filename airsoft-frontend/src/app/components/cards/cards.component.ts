import {Component, Input, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TagModule} from 'primeng/tag';
import {Router} from '@angular/router';
import {filter} from 'rxjs';


@Component({
  selector: 'app-cards',
  imports: [
    CommonModule,
    TagModule,
  ],
  templateUrl: './cards.component.html',
  styleUrl: './cards.component.css'
})
export class CardsComponent implements OnInit {

  @Input() cards: any[] = [];
  @Input() filter: string = '';

  constructor(
    private router: Router
  ) { }

  ngOnInit() {
    this.filterProduct();
  }

  openProduct(id: string): void {
      this.router.navigate(['/products/' + id + '/details']);
  }

  filterProduct(): void {
    switch (this.filter) {
      case 'new': {
        this.cards = this.cards.filter(product => product.new)
        break;
      }
      case '!new': {
        this.cards = this.cards.filter(product => !product.new)
        break;
      }
    }
  }

  protected readonly parseFloat = parseFloat;
}
