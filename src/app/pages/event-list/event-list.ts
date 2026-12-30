import { Component, computed, inject, signal } from '@angular/core';
import { EventCard } from '../../components/event-card/event-card';
import { EVENTS } from '../../data/events.data';
import { EventItem } from '../../models/event-item';
import { Favorites } from '../../services/favorites';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  private readonly favorites = inject(Favorites);

  protected readonly events = signal<EventItem[]>(EVENTS);
  protected readonly favoriteCount = this.favorites.count;

  // "Sport" has no event yet: selecting it shows the @empty message.
  protected readonly categories = ['All', 'Workshop', 'Talk', 'Meetup', 'Competition', 'Sport'];
  protected readonly selectedCategory = signal('All');

  // Recomputed automatically when the events or the selected category change.
  protected readonly filteredEvents = computed(() => {
    const category = this.selectedCategory();
    return category === 'All'
      ? this.events()
      : this.events().filter((event) => event.category === category);
  });

  protected selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  protected isFavorite(id: number): boolean {
    return this.favorites.ids().includes(id);
  }

  protected toggleFavorite(id: number): void {
    // Return a new array: a Signal only notifies when it receives a new reference.
    this.favorites.ids.update((ids) =>
      ids.includes(id) ? ids.filter((favoriteId) => favoriteId !== id) : [...ids, id],
    );
  }
}
