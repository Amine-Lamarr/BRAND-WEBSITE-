
import { MembershipPlan, Service, Supplement } from './types';

export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
  venum_bags: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1974&auto=format&fit=crop", 
  interior_mirror: "https://image2url.com/r2/default/images/1769870544448-52dc4ca7-9307-4c01-976a-2bbe5b35f02f.jpeg",
  interior_neon: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop",
  coach_portrait: "https://images.unsplash.com/photo-1567013127542-490d757e51fe?q=80&w=1974&auto=format&fit=crop"
};

export const PLANS: MembershipPlan[] = [
  {
    id: '1m',
    duration: '1 Month',
    price: '130 DH',
    subtext: 'Basic Strength Training',
    features: ['Full Gym Access', 'Strength Equipment', 'Free Coaching Session', 'Lockers & Showers']
  },
  {
    id: '1m-cardio',
    duration: '1 Month + Cardio',
    price: '150 DH',
    subtext: 'The Full Experience',
    features: ['Full Gym Access', 'All Cardio Machines', 'Free Coaching Session', 'Personalized Form Check']
  },
  {
    id: '3m',
    duration: '3 Months',
    price: '116 DH',
    subtext: 'Per Month / 350 DH Total',
    features: ['All Month Features', 'Priority Equipment', 'Progression Tracking', 'Save 10% Overall']
  },
  {
    id: '6m',
    duration: '6 Months',
    price: '100 DH',
    subtext: 'Per Month / 600 DH Total',
    features: ['Advanced Training Access', 'Free Supplement Consultation', 'Long-term Planning', 'Save 20% Overall'],
    isPopular: true
  },
  {
    id: '1y',
    duration: '1 Year',
    price: '75 DH',
    subtext: 'Per Month / 900 DH Total',
    features: ['VIP Access', 'Lowest Monthly Rate', 'Annual Body Assessment', 'Exclusive HERO Merch Discount']
  },
  {
    id: '2p1y',
    duration: '2 People - 1 Year',
    price: '50 DH',
    subtext: 'Per Person / Per Month',
    features: ['Duo Training Partner', 'Shared Goals', 'Best Value Plan', 'Total: 1200 DH Annual']
  }
];

export const SERVICES: Service[] = [
  {
    id: 'strength',
    title: 'Strength Training',
    description: 'Modern heavy-duty equipment for building elite power and muscle definition.',
    icon: 'Dumbbell',
    image: IMAGES.interior_neon
  },
  {
    id: 'cardio',
    title: 'Cardio Zone',
    description: 'High-end treadmills, bikes, and rowers to incinerate fat and boost endurance.',
    icon: 'Zap',
    image: "https://image2url.com/r2/default/images/1769867766336-6191a9b4-3660-4c2b-a0cf-73a1a3546e30.jpeg"
  },
  {
    id: 'beginner',
    title: 'Free Beginner Coaching',
    description: 'First time? Our IFBB certified experts show you exactly how to use machines.',
    icon: 'UserCheck',
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 'kickboxing',
    title: 'Kids Kickboxing',
    description: 'Specialized Venum equipment area for discipline, focus and strength.',
    icon: 'Shield',
    image: IMAGES.venum_bags
  }
];

export const SUPPLEMENTS: Supplement[] = [
  { 
    id: 'creatine', 
    name: 'Creatine Monohydrate', 
    category: 'Strength', 
    image: "https://image2url.com/r2/default/images/1769866543437-e2bf2d14-e523-4ff1-ab3f-852bafbe3451.jpeg",
    description: 'The gold standard for power. Boosts ATP production for explosive energy and muscle volume.'
  },
  { 
    id: 'mass', 
    name: 'Serious Mass Gainer', 
    category: 'Muscle', 
    image: "https://image2url.com/r2/default/images/1769866820333-05bf92f3-0cb4-4445-a6a1-6d602cbaf5fa.png",
    description: 'Ultimate formula for hard gainers. High-calorie blend to fuel massive growth and recovery.'
  },
  { 
    id: 'zinc', 
    name: 'Chelated Zinc', 
    category: 'Recovery', 
    image: "https://image2url.com/r2/default/images/1769866749834-932cf7da-222c-4a7e-873c-9c44f30c2d35.png",
    description: 'Essential mineral for hormonal balance and immune support. Speeds up repair after intense sets.'
  },
  { 
    id: 'omega', 
    name: 'Pure Omega-3', 
    category: 'Health', 
    image: "https://image2url.com/r2/default/images/1769867173793-690d9119-ed8f-43ed-a41a-750cbb5ccebd.jpeg",
    description: 'Elite fatty acids for joint mobility, heart health, and anti-inflammatory support.'
  }
];

export const GYM_DETAILS = {
  name: 'HERO GYM',
  location: 'Ouarzazate, Morocco',
  coach: 'Ghali Elmakhloufi',
  certification: 'IFBB Certified Trainer',
  openingHours: 'Tous les jours de la semaine',
  paymentMethods: ['Cash', 'Bank Transfer'],
  social: {
    instagram: 'https://www.instagram.com/herogym.ma/',
    facebook: 'https://www.facebook.com/share/1CL2Y4nQpQ/'
  }
};
