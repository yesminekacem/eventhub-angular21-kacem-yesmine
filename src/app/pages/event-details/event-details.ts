import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EVENTS } from '../../data/events.data';

@Component({
  selector: 'app-event-details',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails {
  // Filled with the :id route parameter thanks to withComponentInputBinding().
  // A route parameter is always a string, so it is converted before comparing.
  readonly id = input.required<string>();

  protected readonly event = computed(() => EVENTS.find((event) => event.id === Number(this.id())));
}
