export interface Country {
  name: string;
  flag: string;
  route: string;
}

export interface NewsItem {
  id: string;
  title: string;
  link: string;
  badge?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  route: string;
}

export interface OfficeContact {
  country: string;
  flag: string;
  city: string;
  address: string;
  email: string;
  phone: string[];
  website?: string;
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
  link: string;
}

export interface Testimonial {
  id: string;
  name: string;
  message: string;
  rating: number;
  country: string;
}

export interface Scholarship {
  id: string;
  title: string;
  country: string;
  deadline: string;
  link: string;
  description: string;
}

export interface Course {
  id: string;
  title: string;
  duration: string;
  fee: string;
  level: string;
  country: string;
}
