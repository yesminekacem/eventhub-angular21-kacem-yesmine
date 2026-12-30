import { EventItem } from '../models/event-item';

export const EVENTS: EventItem[] = [
  {
    id: 1,
    title: 'TypeScript Workshop',
    category: 'Workshop',
    date: '2027-02-10',
    place: 'Campus, Lab 3',
    price: 0,
    imageUrl: 'assets/typescript.svg',
    description:
      'Introduction to TypeScript: types, interfaces, classes and generics. Bring your laptop, every topic comes with a short exercise.',
  },
  {
    id: 2,
    title: 'AI in Everyday Life',
    category: 'Talk',
    date: '2027-02-18',
    place: 'Main auditorium',
    price: 5,
    imageUrl: 'assets/ai.svg',
    description:
      'A talk on how artificial intelligence already shapes search, health and transport, followed by a question and answer session.',
  },
  {
    id: 3,
    title: 'Web Developers Meetup',
    category: 'Meetup',
    date: '2027-03-04',
    place: 'Student cafe',
    price: 0,
    imageUrl: 'assets/web.svg',
    description:
      'An informal evening to meet other web developers, present a side project in five minutes and find teammates.',
  },
  {
    id: 4,
    title: '24h Hackathon',
    category: 'Competition',
    date: '2027-03-20',
    place: 'Innovation hub',
    price: 15,
    imageUrl: 'assets/hackathon.svg',
    description:
      'Teams of four have 24 hours to build a working prototype. Meals are included and a jury rewards the three best projects.',
  },
  {
    id: 5,
    title: 'UX Design Workshop',
    category: 'Workshop',
    date: '2027-04-07',
    place: 'Campus, Room 12',
    price: 12.5,
    imageUrl: 'assets/ux.svg',
    description:
      'Go from user interviews to a clickable mockup in one afternoon. No previous design experience is needed.',
  },
  {
    id: 6,
    title: 'Cybersecurity Talk',
    category: 'Talk',
    date: '2027-04-22',
    place: 'Main auditorium',
    price: 0,
    imageUrl: 'assets/security.svg',
    description:
      'Learn how the most common attacks work, from phishing to weak passwords, and which habits protect you from them.',
  },
];
