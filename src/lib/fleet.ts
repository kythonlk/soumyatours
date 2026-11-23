export interface FleetPhoto {
  src: string;
  alt: string;
  label: string;
}

export interface FleetVehicle {
  id: string;
  name: string;
  type: string;
  available: number;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  gallery?: FleetPhoto[];
}

export const fleet: FleetVehicle[] = [
  {
    id: 'nissan-caravan',
    name: 'Nissan Caravan E25',
    type: 'Van hire',
    available: 1,
    description:
      'A practical, spacious van for family outings, airport transfers, and multi-day trips across Sri Lanka.',
    highlights: ['Family & group journeys', 'Written route quote'],
    image: '/images/fleet-nissan-caravan.webp',
    imageAlt: 'White Nissan Caravan E25 passenger van (number plate blurred)',
    gallery: [
      {
        src: '/images/fleet-nissan-caravan.webp',
        alt: 'White Nissan Caravan E25 passenger van exterior view (number plate blurred)',
        label: 'Exterior',
      },
      {
        src: '/images/fleet-caravan-interior.webp',
        alt: 'Nissan Caravan E25 passenger seating cabin with headrests and seatbelts',
        label: 'Cabin',
      },
      {
        src: '/images/fleet-caravan-rear-seats.webp',
        alt: 'Nissan Caravan E25 rear passenger row seating',
        label: 'Rear seats',
      },
    ],
  },
  {
    id: 'sunlong-30-seat-bus',
    name: 'Sunlong 30-Seater Coach',
    type: '30-seat bus hire',
    available: 1,
    description:
      'An air-conditioned 30-seat tour coach with 30 fixed seats (no jumping seats) and an on-board cool box — built for large family groups, pilgrimages, and corporate outings.',
    highlights: ['30 fixed seats (no jump seats)', 'On-board cool box'],
    image: '/images/fleet-sunlong-bus.webp',
    imageAlt: 'White Sunlong 30-seater tour coach exterior front view (number plate blurred)',
    gallery: [
      {
        src: '/images/fleet-sunlong-bus.webp',
        alt: 'White Sunlong 30-seater tour coach exterior front view (number plate blurred)',
        label: 'Exterior',
      },
      {
        src: '/images/fleet-sunlong-interior.webp',
        alt: 'Sunlong 30-seater coach cabin with 30 fixed seats and front cool box',
        label: 'Interior',
      },
      {
        src: '/images/fleet-sunlong-rear.webp',
        alt: 'Sunlong 30-seater tour coach rear exterior view (number plate blurred)',
        label: 'Rear',
      },
    ],
  },
  {
    id: 'mercedes-benz-amg-c-class',
    name: 'Mercedes-Benz AMG C-Class',
    type: 'Premium car hire',
    available: 1,
    description:
      'A refined AMG Line sedan with full black leather cabin for weddings, private airport transfers, business travel, and special occasions.',
    highlights: ['Private & wedding travel', 'Leather cabin & boot'],
    image: '/images/fleet-amg-c-class.webp',
    imageAlt: 'Dark grey Mercedes-Benz AMG C-Class sedan exterior front view (number plate blurred)',
    gallery: [
      {
        src: '/images/fleet-amg-c-class.webp',
        alt: 'Dark grey Mercedes-Benz AMG C-Class sedan exterior front view (number plate blurred)',
        label: 'Front',
      },
      {
        src: '/images/fleet-amg-interior.webp',
        alt: 'Mercedes-Benz AMG C-Class black leather rear passenger cabin',
        label: 'Interior',
      },
      {
        src: '/images/fleet-amg-rear.webp',
        alt: 'Mercedes-Benz AMG C-Class sedan rear exterior view (number plate blurred)',
        label: 'Rear',
      },
      {
        src: '/images/fleet-amg-boot.webp',
        alt: 'Mercedes-Benz AMG C-Class open luggage boot',
        label: 'Boot',
      },
    ],
  },
];
