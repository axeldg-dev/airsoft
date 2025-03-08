import {Component} from '@angular/core';

import {StripeElementsOptions} from '@stripe/stripe-js';
import {
  injectStripe,
  StripeElementsDirective,
  StripePaymentElementComponent
} from 'ngx-stripe';

@Component({
  selector: 'app-strip-payment',
  template: `
    <ngx-stripe-elements [stripe]="stripe" [elementsOptions]="elementsOptions">
      <ngx-stripe-payment/>
    </ngx-stripe-elements>
  `,
  imports: [
    StripeElementsDirective,
    StripePaymentElementComponent
  ]
})
export class StripePaymentComponent {
  stripe = injectStripe("pk_test_51Pd6p3KCuVd7MUBDBOqdxGTSZxMC67iky852DyxhoWtUsR3SfLWQGdLi1mDcD2YmPx44dKbp8hJFNm047Uk2dB3I003P6zzQzf");
  elementsOptions: StripeElementsOptions = {
    locale: 'fr',
    clientSecret: '{{CLIENT_SECRET}}'
  };
}
