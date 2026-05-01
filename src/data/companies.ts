import AnzoHero from '../../assets/Anzo hero.jpg';
import MatsindaHero from '../../assets/matsinda hero.jpg';
export const BOOKING_URL = 'https://famous.ai/api/crm/69f354091a0b710c5a103a3c/calendar/public?calendarId=698c2c3b-6008-464b-bd06-f98c4ee6399b&view=booking';

export interface Company {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  hero: string;
  accent: string;
  bookingLabel?: string;

  services: { title: string; description: string }[];
  events: { title: string; date: string; description: string; image: string }[];
  gallery: string[];
  team: { name: string; role: string; image: string }[];
  stats: { label: string; value: string }[];
}

export const COMPANIES: Record<string, Company> = {
  'anzo-sweets': {
    slug: 'anzo-sweets',
    name: 'Anzo Sweets and Fun',
    tagline: 'Where Joy Meets Adventure',
    description: 'A premier amusement park and entertainment destination delivering unforgettable experiences for families across Cameroon.',
    longDescription: 'Anzo Sweets and Fun is a flagship entertainment venture under Anzo Holdings, dedicated to creating world-class amusement experiences. From thrilling rides to immersive entertainment shows, we bring joy and lasting memories to every visitor.',
    hero: AnzoHero,
    accent: 'orange',
    services: [
      { title: 'Thrill Rides', description: 'Roller coasters, carousels and adrenaline-packed attractions for all ages.' },
      { title: 'Family Zones', description: 'Safe, joyful play areas designed especially for children and young families.' },
      { title: 'Live Entertainment', description: 'Concerts, shows and performances throughout the year.' },
      { title: 'Private Events', description: 'Birthday parties, corporate gatherings and special celebrations.' },
      { title: 'Food & Beverage', description: 'Diverse dining experiences from quick bites to fine cuisine.' },
      { title: 'Seasonal Festivals', description: 'Themed festivals and events that bring our park to life year-round.' },
    ],
    events: [
      { title: 'Summer Splash Festival', date: 'July 15, 2026', description: 'A water-themed weekend of fun, music and family activities.', image: 'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554655015_1dfcc2a4.jpg' },
      { title: 'Night of Lights Parade', date: 'August 22, 2026', description: 'A spectacular illuminated parade with floats, performers and fireworks.', image: 'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554657282_50d20165.jpg' },
      { title: 'Family Fun Weekend', date: 'September 5, 2026', description: 'Special pricing and exclusive activities for families.', image: 'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554660659_14e69ccf.jpg' },
    ],
    gallery: [
      '../../assets/Anzo baounce pool.jpg',
      '../../assets/Anzo team.jpg',
      '../../assets/Anzo sweets and fun logo.jpg',
      '../../assets/Anzo hero.jpg',
    ],
    team: [],
    stats: [
      { label: 'Annual Visitors', value: '500K+' },
      { label: 'Attractions', value: '40+' },
      { label: 'Events Hosted', value: '120' },
      { label: 'Years of Joy', value: '8' },
    ],
  },
  'matsinda-corporation': {
    slug: 'matsinda-corporation',
    name: 'Matsinda Corporation Sarl',
    tagline: 'Empowering Women, Transforming Communities',
    description: 'A women\'s empowerment association dedicated to uplifting, supporting and advancing women across all spheres of life.',
    longDescription: 'Matsinda Corporation Sarl champions the cause of women through mentorship, leadership development, advocacy and community building. We believe empowered women build empowered communities, and our programmes are designed to unlock the full potential of every woman we serve.',
    hero: MatsindaHero,
    accent: 'orange',
    services: [
      { title: 'Leadership Development', description: 'Comprehensive programmes building the next generation of women leaders.' },
      { title: 'Mentorship Network', description: 'Connecting women with experienced mentors across industries.' },
      { title: 'Advocacy & Rights', description: 'Championing women\'s rights and equal opportunity at every level.' },
      { title: 'Skills & Training', description: 'Workshops in professional, technical and life skills.' },
      { title: 'Community Outreach', description: 'Grassroots initiatives uplifting women in underserved communities.' },
      { title: 'Wellness & Support', description: 'Holistic programmes for mental, emotional and physical wellbeing.' },
    ],
    events: [
      { title: 'Women in Leadership Summit', date: 'March 8, 2026', description: 'Annual gathering of women leaders, changemakers and visionaries.', image: 'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554679696_b5353206.jpg' },
      { title: 'Mentorship Connect', date: 'May 20, 2026', description: 'Speed-mentoring event pairing emerging leaders with seasoned mentors.', image: 'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554678020_b9f975e4.jpg' },
      { title: 'Empowerment Gala', date: 'November 12, 2026', description: 'A celebration of women\'s achievements and impact stories.', image: 'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554679500_38dbf01a.jpg' },
    ],
    gallery: [
      'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554573879_3a8b7861.jpg',
      'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554679696_b5353206.jpg',
      'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554678020_b9f975e4.jpg',
      'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554679500_38dbf01a.jpg',
    ],
    team: [],
    stats: [
      { label: 'Women Empowered', value: '10K+' },
      { label: 'Programmes', value: '25' },
      { label: 'Mentors', value: '300+' },
      { label: 'Communities', value: '40' },
    ],
  },
  'recycling': {
    slug: 'recycling',
    name: 'Anzo Recycling',
    tagline: 'Sustainable Solutions for a Cleaner Tomorrow',
    description: 'A modern recycling company committed to environmental stewardship, circular economy and sustainable waste management.',
    longDescription: 'Anzo Recycling transforms waste into opportunity. Through advanced sorting, processing and partnerships, we help businesses and communities reduce environmental impact while creating economic value from materials that would otherwise be lost.',
    hero: 'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554593277_ff3405f6.jpg',
    accent: 'orange',
    services: [
      { title: 'Plastic Recycling', description: 'Collection, sorting and processing of plastic waste streams.' },
      { title: 'Paper & Cardboard', description: 'Industrial-scale recycling of paper-based materials.' },
      { title: 'E-Waste Management', description: 'Safe handling and recycling of electronic waste.' },
      { title: 'Metal Recovery', description: 'Recovery and processing of ferrous and non-ferrous metals.' },
      { title: 'Corporate Programmes', description: 'Tailored sustainability programmes for businesses.' },
      { title: 'Community Education', description: 'Awareness campaigns and recycling education initiatives.' },
    ],
    events: [
      { title: 'World Environment Day', date: 'June 5, 2026', description: 'Community clean-up and recycling awareness drive.', image: 'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554702510_57e9c9ff.jpg' },
      { title: 'Sustainability Summit', date: 'October 18, 2026', description: 'Industry leaders gather to advance circular economy practices.', image: 'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554703508_fccdd0df.jpg' },
      { title: 'Green Schools Initiative', date: 'February 14, 2026', description: 'Bringing recycling education to schools across Cameroon.', image: 'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554704217_67d006ab.jpg' },
    ],
    gallery: [
      'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554593277_ff3405f6.jpg',
      'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554702510_57e9c9ff.jpg',
      'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554703508_fccdd0df.jpg',
      'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554704217_67d006ab.jpg',
    ],
    team: [],
    stats: [
      { label: 'Tons Recycled', value: '50K+' },
      { label: 'Partners', value: '200+' },
      { label: 'Communities', value: '60' },
      { label: 'CO2 Reduced', value: '15K t' },
    ],
  },
  'construction': {
    slug: 'construction',
    name: 'Anzo Construction',
    tagline: 'Building Tomorrow\'s Landmarks Today',
    description: 'A premier construction company delivering exceptional residential, commercial and infrastructure projects with uncompromising quality.',
    longDescription: 'Anzo Construction combines master craftsmanship with modern engineering to deliver projects that stand the test of time. From luxury residences to large-scale commercial developments, we are committed to excellence at every stage of the build.',
    hero: 'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554613509_ad2f3eb1.jpg',
    accent: 'orange',
    services: [
      { title: 'Residential Construction', description: 'Custom homes and luxury residential developments.' },
      { title: 'Commercial Projects', description: 'Office buildings, retail spaces and mixed-use developments.' },
      { title: 'Infrastructure', description: 'Roads, bridges and large-scale public infrastructure.' },
      { title: 'Renovation & Refurbishment', description: 'Transforming existing spaces with modern excellence.' },
      { title: 'Project Management', description: 'End-to-end management from design to delivery.' },
      { title: 'Sustainable Building', description: 'Green construction practices and eco-conscious design.' },
    ],
    events: [
      { title: 'Project Showcase 2026', date: 'April 10, 2026', description: 'Presenting our latest landmark developments and partners.', image: 'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554724647_6655bc76.jpg' },
      { title: 'Industry Networking Night', date: 'September 28, 2026', description: 'Connecting architects, developers and construction professionals.', image: 'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554723131_f849a495.jpg' },
      { title: 'Safety & Innovation Forum', date: 'December 3, 2026', description: 'Advancing construction safety standards and innovation.', image: 'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554613509_ad2f3eb1.jpg' },
    ],
    gallery: [
      'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554613509_ad2f3eb1.jpg',
      'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554724647_6655bc76.jpg',
      'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554723131_f849a495.jpg',
    ],
    team: [],
    stats: [
      { label: 'Projects Delivered', value: '120+' },
      { label: 'Sq Meters Built', value: '2M+' },
      { label: 'Years Experience', value: '15' },
      { label: 'Team Members', value: '450' },
    ],
  },
};

export const COMPANY_LIST = Object.values(COMPANIES);

export const HOLDING_HERO = 'https://d64gsuwffb70l.cloudfront.net/69f354091a0b710c5a103a3c_1777554636536_84bd3ca0.jpg';
