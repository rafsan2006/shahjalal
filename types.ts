export interface Doctor {
  id: string;
  name: string;
  category: string;
  specialty: string;
  qualifications: string;
  chamberTime: string;
  imageUrl?: string;
  isActive: boolean;
}

export interface SiteConfig {
  phoneNumbers: string[];
  address: string;
  emergencyContact: string;
  facebookUrl: string;
  mapEmbedUrl: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  patientPhone: string;
  doctorName: string;
  department?: string;
  date: string;
  time: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  submittedAt: string;
}

export interface AdminUser {
  isAuthenticated: boolean;
}