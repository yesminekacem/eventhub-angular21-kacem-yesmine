# EventHub

EventHub is a client-side Angular application that presents the activities of a student association (workshops, talks, meetups, competitions). Visitors can browse the events, filter them by category, open their details and manage a selection of favorites. The data is defined in TypeScript: there is no API, database or authentication.

## Versions used

| Tool        | Version |
| ----------- | ------- |
| Angular     | 21.2    |
| Angular CLI | 21.2    |
| TypeScript  | 5.9     |
| Node.js     | 24.16   |
| npm         | 11.13   |

## Installation and run

```bash
npm install
npm start
```

`npm start` runs `ng serve`. Open <http://localhost:4200>.

Other commands: `npm run build` (production build) and `npm test` (unit tests).

## Component structure

```text
src/app/
├── app.ts                    root component: Header + <router-outlet>
├── app.routes.ts             routes
├── components/
│   ├── header/               Header
│   └── event-card/           EventCard
├── pages/
│   ├── event-list/           EventList      /events
│   ├── event-details/        EventDetails   /events/:id
│   ├── about/                About          /about (lazy loaded)
│   └── not-found/            NotFound       **
├── data/events.data.ts       the 6 events
├── models/event-item.ts      EventItem interface
└── services/favorites.ts     Signal of favorite ids + computed counter
```

- **Header**: displays the application title and the navigation menu. `routerLinkActive` highlights the current page.
- **EventList**: parent page that holds the events, the selected category and the filtered list. It updates the favorites when a card notifies it.
- **EventCard**: displays one event received through `input()`. It notifies its parent through `output()` when the favorite button is clicked.
- **EventDetails**: reads the `id` from the route and displays the matching event, or a message if the id does not exist.
- **NotFound**: displayed for any unknown URL, with a link back to the events.

The events are in `data/events.data.ts` because both EventList and EventDetails need them. EventList stores them in a Signal. The favorites Signal is in a service so that the selection is kept when the user changes page; it is reset when the page is reloaded.

## Features completed

- [x] List of 6 events, 4 categories, 3 free events
- [x] Category filter, with a “No events available” message (try **Sport**)
- [x] Add / remove favorites, with a counter
- [x] Details page with a message for an unknown id
- [x] Redirect from `/` to `/events`, active menu link, page not found
- [x] About page lazy loaded with `loadComponent()`
- [x] Layout usable on desktop and mobile

## Screenshots

### Event list

![Event list with two favorites](docs/screenshots/events.png)

### Category filter

![List filtered on workshops](docs/screenshots/filter.png)

### Event details

![Details of an event](docs/screenshots/details.png)

### Mobile

![Event list on a mobile screen](docs/screenshots/mobile.png)
