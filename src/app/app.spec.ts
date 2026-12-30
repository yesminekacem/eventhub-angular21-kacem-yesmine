import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';

describe('EventHub', () => {
  let harness: RouterTestingHarness;
  let page: HTMLElement;

  async function open(url: string) {
    await harness.navigateByUrl(url);
    page = harness.fixture.nativeElement;
  }

  function click(label: string) {
    const button = [...page.querySelectorAll('button')].find((b) => b.textContent?.includes(label));
    expect(button).toBeDefined();
    button!.click();
    harness.detectChanges();
  }

  const cards = () => page.querySelectorAll('app-event-card').length;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding())],
    });
    harness = await RouterTestingHarness.create();
  });

  it('redirects the empty URL to the full list', async () => {
    await open('/');
    expect(cards()).toBe(6);
  });

  it('filters by category and shows a message when nothing matches', async () => {
    await open('/events');
    click('Workshop');
    expect(cards()).toBe(2);
    click('Sport');
    expect(cards()).toBe(0);
    expect(page.textContent).toContain('No events available');
  });

  it('adds and removes a favorite, and keeps it after navigation', async () => {
    await open('/events');
    click('Add to favorites');
    expect(page.textContent).toContain('Favorites: 1');
    await open('/events/1');
    await open('/events');
    expect(page.textContent).toContain('Favorites: 1');
    click('Remove from favorites');
    expect(page.textContent).toContain('Favorites: 0');
  });

  it('shows the event matching the route id', async () => {
    await open('/events/2');
    expect(page.querySelector('h1')?.textContent).toContain('AI in Everyday Life');
  });

  it.each(['/events/999', '/events/abc'])('shows a message for %s', async (url) => {
    await open(url);
    expect(page.textContent).toContain('Event not found');
  });

  it('shows the not found page for an unknown URL', async () => {
    await open('/unknown');
    expect(page.textContent).toContain('Page not found');
  });
});
