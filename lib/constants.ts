// Jones Gym Brand Constants
export const BRAND = {
  name: 'Jones Gym',
  tagline: 'Transform Your Body, Transform Your Life',
  location: 'Kowdiar, Thiruvananthapuram',
  address: 'Kowdiar P.O, Devaswom Board Jct, Jn, Nanthancodu, Thiruvananthapuram, Kerala 695003',
  phone: '082818 22345',
  email: 'jonesgymtrivandrum@gmail.com', // Updated to a more likely email or placeholder
  website: 'jonesgym.in',
  rating: '4.9',
  reviewCount: '1,555',
  category: 'Gym',
  hours: 'Open · Closes 9:30 pm',
  plusCode: 'GX84+GM Thiruvananthapuram, Kerala',
  established: '1999',
  experience: '25+',
  socials: {
    instagram: 'https://instagram.com/jonesgym',
    facebook: 'https://facebook.com/jonesgym',
    youtube: 'https://youtube.com/@jonesgym',
  },
};

export const COLORS = {
  primary: '#FF5A1F', // Neon Orange
  secondary: '#00D4FF', // Electric Blue
  background: '#0B0B0B', // Deep Black
  surface: '#121212',
  foreground: '#FFFFFF',
  muted: '#666666',
  border: '#333333',
};

export const ANIMATION = {
  duration: {
    fast: 0.2,
    normal: 0.3,
    slow: 0.5,
    verySlow: 1.0,
  },
  easing: {
    ease: 'ease',
    easeIn: 'easeIn',
    easeOut: 'easeOut',
    easeInOut: 'easeInOut',
    circ: [0.6, 0.04, 0.98, 0.3],
  },
};

export const SECTIONS = {
  hero: { id: 'hero', label: 'Home' },
  about: { id: 'about', label: 'About' },
  guarantee: { id: 'guarantee', label: 'Why Us' },
  facilities: { id: 'facilities', label: 'Facilities' },
  methods: { id: 'methods', label: 'Training' },
  gallery: { id: 'gallery', label: 'Gallery' },
  contact: { id: 'contact', label: 'Contact' },
};

export const COPY = {
  hero: {
    headline: 'Push Your Limits. No Excuses.',
    subheadline: 'Elite fitness training for serious athletes and fitness enthusiasts. State-of-the-art equipment. Expert coaching. Real results.',
    cta: 'Start Your Transformation',
  },
  about: {
    headline: '25 Years of Excellence',
    description:
      'Since 1999, Jones Gym has been Thiruvananthapuram\'s premier fitness destination. We\'ve helped thousands achieve their fitness goals through personalized training programs, cutting-edge equipment, and a supportive community.',
    points: [
      'Expert trainers with 10+ years experience',
      'Personalized nutrition and training plans',
      'State-of-the-art equipment and facilities',
      'Supportive community-driven culture',
    ],
  },
  guarantee: {
    headline: 'Why Choose Jones Gym',
    description: 'Join thousands of satisfied members who have transformed their lives with our expert guidance and world-class facilities.',
    badge: 'Industry Leaders',
    reasons: [
      {
        stat: '25+',
        label: 'Years of Excellence',
      },
      {
        stat: '5000+',
        label: 'Satisfied Members',
      },
      {
        stat: '50+',
        label: 'Certified Trainers',
      },
      {
        stat: '98%',
        label: 'Member Satisfaction',
      },
    ],
  },
  facilities: {
    headline: 'Jones Gym Facilities',
    description: 'Everything you need to achieve your fitness goals.',
    items: [
      {
        title: 'Equipment',
        description: '50+ pieces of high spec cardio and strength equipment. US imported latest generation Hoist equipment kit. Expert trainers available for machine demos and assistance at any time.',
      },
      {
        title: 'Showers & Changing Rooms',
        description: 'Large men\'s and ladies\' showers and changing rooms. Bright, spacious facilities with toilets and regular cleaning throughout the day to ensure highest levels of cleanliness.',
      },
      {
        title: 'Group Classes',
        description: 'Widest variety of fitness and group exercise classes. Whether you want to lose weight, tone up, gain muscle, or improve strength and endurance - all with best instructors to give you the motivation you need.',
      },
      {
        title: 'Free Parking',
        description: 'Dedicated valet parking staff ready to help. Free parking available with professional support. We understand how hard it is to find parking in the city.',
      },
    ],
  },
  methods: {
    headline: 'Our Training Philosophy',
    description: 'Customized programs tailored to your goals and fitness level.',
    items: [
      {
        title: 'Strength Building',
        description: 'Progressive resistance training to build muscle and increase power.',
      },
      {
        title: 'Fat Loss',
        description: 'High-intensity interval training combined with nutrition coaching.',
      },
      {
        title: 'Athletic Performance',
        description: 'Sport-specific training programs for competitive athletes.',
      },
      {
        title: 'Recovery & Mobility',
        description: 'Yoga, stretching, and recovery sessions for optimal results.',
      },
    ],
  },
  contact: {
    headline: 'Ready to Transform?',
    description: 'Get in touch with our team. We\'ll create a personalized plan just for you.',
    formLabels: {
      firstName: 'First Name',
      lastName: 'Last Name',
      phone: 'Phone Number',
      email: 'Email',
      message: 'Tell us about your fitness goals',
    },
  },
};

