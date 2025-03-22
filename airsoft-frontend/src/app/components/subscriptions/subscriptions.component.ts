import { Component } from '@angular/core';
import {CardsComponent} from "../cards/cards.component";
import {NgIf} from "@angular/common";
import {ReactiveFormsModule} from "@angular/forms";

@Component({
  selector: 'app-subscriptions',
    imports: [
        CardsComponent,
        NgIf,
        ReactiveFormsModule
    ],
  templateUrl: './subscriptions.component.html',
  styleUrl: './subscriptions.component.css'
})
export class SubscriptionsComponent {

}
