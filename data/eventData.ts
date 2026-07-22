export interface EventData {
  childName: string;
  childAge: number;
  eventTitle: string;
  subtitle: string;
  heroImage: string;
  eventDate: string;
  eventTime: string;
  eventLocation: string;
  eventAddress: string;
  dresscode: string;
  theme: string;
  about: string;
  googleMapsUrl: string;
}

export interface TimelineEvent {
  id: string;
  time: string;
  title: string;
  description: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export const eventData: EventData = {
  childName: 'Athena',
  childAge: 1,
  eventTitle: 'Athena is Turning One!',
  subtitle: 'Join us for an enchanting celebration as our little princess marks her first milestone',
  heroImage: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=1200&h=800&fit=crop',
  eventDate: 'Saturday, September 14th, 2024',
  eventTime: '2:00 PM - 5:00 PM',
  eventLocation: 'The Grand Botanical Garden Pavilion',
  eventAddress: '1234 Rose Garden Drive, San Francisco, CA 94102',
  dresscode: 'Smart Casual / Garden Party Attire',
  theme: "Enchanted Garden - A Garden of Wonder",
  about: `Athena has completed her first beautiful year of life, and we couldn't be more thrilled to celebrate this remarkable milestone with you. From first smiles to precious giggles, every moment has been filled with wonder and joy. Join us as we gather to honor her growth, share in our family's happiness, and create lasting memories together.`,
  googleMapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0192207825267!2d-122.41941592346816!3d37.77492961110673!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808a5d3b6f6f%3A0x8b6b6b6b6b6b6b6b!2sGolden%20Gate%20Park%2C%20San%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1234567890',
};

export const timeline: TimelineEvent[] = [
  {
    id: '1',
    time: '2:00 PM',
    title: 'Guest Arrival & Welcome',
    description: 'Guests arrive and are welcomed with refreshments',
  },
  {
    id: '2',
    time: '2:30 PM',
    title: 'Games & Activities',
    description: 'Fun interactive games and activities for all ages',
  },
  {
    id: '3',
    time: '3:30 PM',
    title: 'Cake Cutting Ceremony',
    description: "It's time for Athena's special moment!",
  },
  {
    id: '4',
    time: '4:00 PM',
    title: 'Photo Memories',
    description: 'Beautiful photo sessions and family portraits',
  },
  {
    id: '5',
    time: '5:00 PM',
    title: 'Farewell & Goodbyes',
    description: 'Thank you for celebrating with us!',
  },
];

export const gallery: GalleryImage[] = [
  {
    id: '1',
    src: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&h=400&fit=crop',
    alt: 'Athena smiling',
    title: 'First Smiles',
  },
  {
    id: '2',
    src: 'https://images.unsplash.com/photo-1493454673945-cd489196e675?w=400&h=400&fit=crop',
    alt: 'Baby with flowers',
    title: 'Garden Moments',
  },
  {
    id: '3',
    src: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&h=400&fit=crop',
    alt: 'Baby playing',
    title: 'Playtime Fun',
  },
  {
    id: '4',
    src: 'https://images.unsplash.com/photo-1539689867641-cdac1c172787?w=400&h=400&fit=crop',
    alt: 'Family moment',
    title: 'Family Love',
  },
  {
    id: '5',
    src: 'https://images.unsplash.com/photo-1503454537688-e6017122e928?w=400&h=400&fit=crop',
    alt: 'Baby portrait',
    title: 'Pure Joy',
  },
  {
    id: '6',
    src: 'https://images.unsplash.com/photo-1522903166997-b3e4b5e6f2c6?w=400&h=400&fit=crop',
    alt: 'Athena laughing',
    title: 'Precious Laughter',
  },
];

export const socialLinks: SocialLink[] = [
  {
    name: 'Instagram',
    url: '#',
    icon: '📷',
  },
  {
    name: 'Facebook',
    url: '#',
    icon: '👥',
  },
  {
    name: 'Email',
    url: 'mailto:info@athenafirst.com',
    icon: '✉️',
  },
];

export const contactInfo = {
  email: 'hello@athenafirst.com',
  phone: '+1 (555) 123-4567',
  address: '1234 Rose Garden Drive, San Francisco, CA 94102',
};

export const thankYouMessage = 'Thank you for celebrating this precious milestone with us. Your love and support mean everything to Athena and our family.';