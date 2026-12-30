import { Injectable, computed, signal } from '@angular/core';

/**
 * Holds the favorites. A service lives as long as the application, so the
 * selection is kept when the user leaves the list page and comes back.
 */
@Injectable({ providedIn: 'root' })
export class Favorites {
  readonly ids = signal<number[]>([]);
  readonly count = computed(() => this.ids().length);
}
