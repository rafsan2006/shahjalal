import { Doctor, SiteConfig } from './types';

export const INITIAL_SITE_CONFIG: SiteConfig = {
  phoneNumbers: ['01329-649090', '01329-649082', '01511157141'],
  address: 'Ramghatla (Topton Building, 3rd Floor), Kandirpar, Cumilla',
  emergencyContact: '01329-649090',
  facebookUrl: 'https://www.facebook.com/share/1G5yCC7Nxo/',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.578643506168!2d91.1793773!3d23.4619736!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x37547f2497d3075b%3A0x6765d7058869150!2sKandirpar%2C%20Cumilla!5e0!3m2!1sen!2sbd!4v1650000000000!5m2!1sen!2sbd' 
};

export const INITIAL_DOCTOR_CATEGORIES = [
  'Medicine & Diabetes',
  'Orthopedics',
  'Gynecology & Infertility',
  'Urology',
  'Dermatology & Venereology',
  'Pediatrics & Child Neurology',
  'ENT',
  'Psychiatry',
  'Dental'
];

export const INITIAL_DOCTORS: Doctor[] = [
  // Medicine & Diabetes
  {
    id: '1',
    name: 'Dr. S.M. Zayed',
    category: 'Medicine & Diabetes',
    specialty: 'Internal Medicine',
    qualifications: 'MBBS, FCPS (Medicine)',
    chamberTime: '3:00 PM - 8:00 PM',
    isActive: true
  },
  {
    id: '2',
    name: 'Dr. Minhaj Uddin Bhuiyan',
    category: 'Medicine & Diabetes',
    specialty: 'Internal Medicine & Diabetes',
    qualifications: 'MBBS, DEM',
    chamberTime: '4:00 PM - 9:00 PM',
    isActive: true
  },
  {
    id: '3',
    name: 'Dr. Md. Monir Hossen',
    category: 'Medicine & Diabetes',
    specialty: 'General Medicine',
    qualifications: 'MBBS, BCS (Health)',
    chamberTime: '5:00 PM - 8:00 PM',
    isActive: true
  },
  // Orthopedics
  {
    id: '4',
    name: 'Prof. Dr. Tojammel Hossen',
    category: 'Orthopedics',
    specialty: 'Orthopedic Surgery',
    qualifications: 'MBBS, MS (Ortho)',
    chamberTime: 'On Call',
    isActive: true
  },
  {
    id: '5',
    name: 'Dr. Md. Rohmot Ullah Shuvo',
    category: 'Orthopedics',
    specialty: 'Orthopedics & Trauma',
    qualifications: 'MBBS, D-Ortho',
    chamberTime: '2:00 PM - 6:00 PM',
    isActive: true
  },
  // Gynecology
  {
    id: '6',
    name: 'Dr. Asma Majumder Toma',
    category: 'Gynecology & Infertility',
    specialty: 'Gynecology & Obs.',
    qualifications: 'MBBS, FCPS (Gynae)',
    chamberTime: '3:00 PM - 7:00 PM',
    isActive: true
  },
  {
    id: '7',
    name: 'Dr. Sanjida Jahan (Mithila)',
    category: 'Gynecology & Infertility',
    specialty: 'Gynecology',
    qualifications: 'MBBS, DGO',
    chamberTime: '4:00 PM - 8:00 PM',
    isActive: true
  },
  {
    id: '8',
    name: 'Dr. Sharmin Ali (Jui)',
    category: 'Gynecology & Infertility',
    specialty: 'Gynecology',
    qualifications: 'MBBS, MCPS',
    chamberTime: '5:00 PM - 9:00 PM',
    isActive: true
  },
  // Urology
  {
    id: '9',
    name: 'Prof. Dr. Musa Bhuiyan Bablu',
    category: 'Urology',
    specialty: 'Urology Specialist',
    qualifications: 'MBBS, MS (Urology)',
    chamberTime: 'Friday Only',
    isActive: true
  },
  // Dermatology
  {
    id: '10',
    name: 'Dr. Mahmudur Rahman',
    category: 'Dermatology & Venereology',
    specialty: 'Skin & VD',
    qualifications: 'MBBS, DDV',
    chamberTime: '3:00 PM - 6:00 PM',
    isActive: true
  },
  {
    id: '11',
    name: 'Dr. Sayed Ibn Foysal',
    category: 'Dermatology & Venereology',
    specialty: 'Skin, Allergy & Sexual Medicine',
    qualifications: 'MBBS, MD (Dermatology)',
    chamberTime: '4:00 PM - 8:00 PM',
    isActive: true
  },
  // Pediatrics
  {
    id: '12',
    name: 'Dr. Mahajur Alam (Sumon)',
    category: 'Pediatrics & Child Neurology',
    specialty: 'Child Specialist',
    qualifications: 'MBBS, DCH',
    chamberTime: '10:00 AM - 1:00 PM',
    isActive: true
  },
  // ENT
  {
    id: '13',
    name: 'Dr. Gaziul Huq',
    category: 'ENT',
    specialty: 'Ear, Nose & Throat',
    qualifications: 'MBBS, DLO',
    chamberTime: '5:00 PM - 9:00 PM',
    isActive: true
  },
  // Psychiatry
  {
    id: '14',
    name: 'Dr. Belayet Hossen Bhuiyan',
    category: 'Psychiatry',
    specialty: 'Mental Health Specialist',
    qualifications: 'MBBS, M-Phil (Psychiatry)',
    chamberTime: 'Thursday Only',
    isActive: true
  },
  // Dental
  {
    id: '15',
    name: 'Dr. Md. Aminul Islam Mahin',
    category: 'Dental',
    specialty: 'Dental Surgeon',
    qualifications: 'BDS, PGT',
    chamberTime: '4:00 PM - 9:00 PM',
    isActive: true
  },
  {
    id: '16',
    name: 'Dr. Jeba Tahsin Liza',
    category: 'Dental',
    specialty: 'Dental Surgeon',
    qualifications: 'BDS, MPH',
    chamberTime: '10:00 AM - 2:00 PM',
    isActive: true
  }
];