
export interface MembershipPlan {
  id: string;
  duration: string;
  price: string;
  features: string[];
  isPopular?: boolean;
  subtext?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface Supplement {
  id: string;
  name: string;
  category: string;
  image?: string;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
