export type SpecialtyId =
  | 'cardiac'
  | 'orthopedics'
  | 'transplant'
  | 'oncology'
  | 'fertility'
  | 'dental_cosmetic'
  | 'spine_neuro';

export type MedicalHub =
  | 'Delhi NCR'
  | 'Mumbai'
  | 'Chennai'
  | 'Bengaluru'
  | 'Hyderabad';

export interface TreatmentOption {
  id: SpecialtyId;
  name: string;
  procedureExamples: string;
  indiaEstimateUsd: string;
  westernCostUsd: string;
  savingsPercent: string;
  typicalStayDays: string;
  hubs: MedicalHub[];
  hospitals: string[];
  accreditation: string;
}

export const BRAND_CONTACT = {
  brandName: 'MedBridge India',
  tagline: 'Your Trusted Guide to World-Class Healthcare in India',
  phoneDisplay: '+91 9354542787',
  whatsappNumber: '919354542787',
  whatsappUrl: 'https://wa.me/919354542787',
  email: 'sharma1203mohit@gmail.com',
} as const;

export const MEDICAL_HUBS: MedicalHub[] = [
  'Delhi NCR',
  'Mumbai',
  'Chennai',
  'Bengaluru',
  'Hyderabad',
];

export const TREATMENTS: TreatmentOption[] = [
  {
    id: 'cardiac',
    name: 'Cardiac Surgery',
    procedureExamples: 'CABG Bypass, Valve Replacement, TAVR, Pediatric Heart Repair',
    indiaEstimateUsd: '$4,500 – $8,500',
    westernCostUsd: '$70,000 – $150,000',
    savingsPercent: '75–85% savings',
    typicalStayDays: '10–14 days in India',
    hubs: ['Delhi NCR', 'Chennai', 'Bengaluru', 'Mumbai'],
    hospitals: ['Fortis Escorts', 'Apollo Hospitals', 'Medanta — The Medicity', 'Max Super Speciality'],
    accreditation: 'JCI & NABH Accredited',
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics & Joint Replacement',
    procedureExamples: 'Robotic Knee Replacement, Total Hip Replacement, ACL Reconstruction',
    indiaEstimateUsd: '$4,200 – $7,200',
    westernCostUsd: '$35,000 – $55,000',
    savingsPercent: '70–80% savings',
    typicalStayDays: '12–16 days in India',
    hubs: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Hyderabad'],
    hospitals: ['Max Super Speciality', 'Manipal Hospitals', 'Apollo Hospitals', 'Fortis Memorial'],
    accreditation: 'JCI & NABH Accredited',
  },
  {
    id: 'transplant',
    name: 'Organ Transplant',
    procedureExamples: 'Living Donor Liver Transplant, Kidney Transplant, Bone Marrow Transplant',
    indiaEstimateUsd: '$13,500 – $32,000',
    westernCostUsd: '$180,000 – $450,000',
    savingsPercent: '75–85% savings',
    typicalStayDays: '25–35 days in India',
    hubs: ['Delhi NCR', 'Chennai', 'Hyderabad'],
    hospitals: ['Medanta — The Medicity', 'Apollo Hospitals', 'Max Super Speciality', 'Fortis Healthcare'],
    accreditation: 'NOTTO Licensed & JCI',
  },
  {
    id: 'oncology',
    name: 'Oncology & Cancer Care',
    procedureExamples: 'Robotic Tumor Resection, CyberKnife, Immunotherapy, Proton Therapy',
    indiaEstimateUsd: '$4,000 – $15,000',
    westernCostUsd: '$45,000 – $140,000',
    savingsPercent: '65–80% savings',
    typicalStayDays: '14–28 days in India',
    hubs: ['Mumbai', 'Chennai', 'Delhi NCR', 'Bengaluru'],
    hospitals: ['Apollo Proton & Cancer', 'Max Institute of Cancer', 'Fortis Healthcare', 'Manipal Hospitals'],
    accreditation: 'JCI & NABH Accredited',
  },
  {
    id: 'fertility',
    name: 'Fertility & IVF',
    procedureExamples: 'IVF Cycle with ICSI, PGT-A Genetic Screening, Egg Freezing',
    indiaEstimateUsd: '$2,600 – $4,800',
    westernCostUsd: '$15,000 – $28,000',
    savingsPercent: '70–80% savings',
    typicalStayDays: '18–22 days in India',
    hubs: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Hyderabad'],
    hospitals: ['Max Fertility', 'Apollo Fertility', 'Manipal Hospitals', 'Fortis La Femme'],
    accreditation: 'ART Regulated & NABH',
  },
  {
    id: 'dental_cosmetic',
    name: 'Dental & Cosmetic',
    procedureExamples: 'Full-Mouth Zirconia Implants, Smile Design, Reconstructive Plastic Surgery',
    indiaEstimateUsd: '$1,800 – $5,500',
    westernCostUsd: '$12,000 – $38,000',
    savingsPercent: '65–78% savings',
    typicalStayDays: '7–12 days in India',
    hubs: ['Delhi NCR', 'Mumbai', 'Bengaluru'],
    hospitals: ['Fortis Healthcare', 'Apollo Spectra', 'Max Super Speciality', 'Manipal Hospitals'],
    accreditation: 'NABH & ISO Certified',
  },
  {
    id: 'spine_neuro',
    name: 'Spine & Neurology',
    procedureExamples: 'Minimally Invasive Microdiscectomy, Spinal Fusion, Deep Brain Stimulation',
    indiaEstimateUsd: '$4,800 – $11,500',
    westernCostUsd: '$50,000 – $110,000',
    savingsPercent: '70–82% savings',
    typicalStayDays: '12–18 days in India',
    hubs: ['Delhi NCR', 'Chennai', 'Bengaluru', 'Hyderabad'],
    hospitals: ['Medanta — The Medicity', 'Apollo Hospitals', 'Manipal Hospitals', 'Fortis Memorial'],
    accreditation: 'JCI & NABH Accredited',
  },
];

export const MEDICAL_TOURISM_COUNTRIES = [
  'Nigeria',
  'Kenya',
  'Tanzania',
  'Ethiopia',
  'Ghana',
  'Uganda',
  'United Arab Emirates',
  'Saudi Arabia',
  'Oman',
  'Iraq',
  'Yemen',
  'Egypt',
  'Uzbekistan',
  'Kazakhstan',
  'Tajikistan',
  'Bangladesh',
  'United Kingdom',
  'United States',
  'Canada',
  'Other',
] as const;

export const PATIENT_REGIONS = [
  'Africa (Nigeria, Kenya, Tanzania, Ethiopia, Ghana)',
  'Middle East (UAE, Saudi Arabia, Oman, Iraq, Yemen)',
  'CIS (Uzbekistan, Kazakhstan, Tajikistan)',
  'Europe & UK',
  'United States & Canada',
] as const;
