import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventItem } from '../../models/event-item';

@Component({
  selector: 'app-event-card',
  imports: [CurrencyPipe, DatePipe, UpperCasePipe, RouterLink],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css',
})
export class EventCard {
  // Parent -> child
  readonly event = input.required<EventItem>();
  readonly isFavorite = input(false);

  // Child -> parent: sends the id of the event whose button was clicked
  readonly favoriteToggled = output<number>();

  protected onFavoriteClick(): void {
    this.favoriteToggled.emit(this.event().id);
  }
}
