export const PROFILE = {
  fullName: 'Rupendra Kumar Maurya',
  title: 'X-Ray Technician | Radiology Professional',
  tagline:
    'Dedicated to patient-focused radiology workflows, medical imaging support, and safe patient care.',
  location: 'Raebareli, Uttar Pradesh, India',
  shortLocation: 'Raebareli, Uttar Pradesh',
  phone: '7991784714',
  phoneHref: 'tel:+917991784714',
  email: 'mauryarupendra25@gmail.com',
  emailHref: 'mailto:mauryarupendra25@gmail.com',
  nationality: 'Indian',
  languages: ['Hindi', 'English'],
  interests: ['Cricket', 'Music'],
  summary:
    'X-Ray Technician with hospital experience in routine radiology workflows and familiarity with CR and dental X-ray equipment. Focused on patient communication, comfort, safe work practices, accurate workflow support, and coordination with clinical teams.',
  about: [
    'I am Rupendra Kumar Maurya, an X-Ray Technician with professional hospital experience in routine radiology workflows. I have familiarity with CR and dental X-ray equipment and focus on patient communication, comfort, safe work practices, and coordination with clinical teams.',
    'I believe in maintaining an organized, patient-focused approach while supporting medical imaging services.',
  ],
} as const;

export interface ExperienceItem {
  hospital: string;
  location: string;
  role: string;
  duration: string;
  department: string;
  responsibilities: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    hospital: 'Aarogya Hospital',
    location: 'Raebareli, Uttar Pradesh',
    role: 'X-Ray Technician',
    duration: '13 July 2021 – October 2026',
    department: 'Radiology Department',
    responsibilities: [
      'Supported routine X-ray imaging workflows using CR and dental X-ray equipment, according to assigned duties.',
      'Assisted patients through the imaging process.',
      'Communicated instructions with attention to patient comfort and safety.',
      'Worked with hospital teams to support organized and patient-focused radiology services.',
    ],
  },
];

export type SkillCategory = 'Medical Imaging' | 'Patient Care' | 'Professional Skills';

export interface SkillItem {
  id: string;
  label: string;
  category: SkillCategory;
  description: string;
  icon:
    | 'aperture'
    | 'tooth'
    | 'flow'
    | 'hospital'
    | 'chat'
    | 'compass'
    | 'heart'
    | 'shield'
    | 'users'
    | 'clock'
    | 'target'
    | 'cpu';
}

export const SKILLS: SkillItem[] = [
  {
    id: 'cr-xray',
    label: 'CR X-ray Equipment Familiarity',
    category: 'Medical Imaging',
    description: 'Familiarity supporting routine hospital imaging workflows with Computed Radiography systems.',
    icon: 'aperture',
  },
  {
    id: 'dental-xray',
    label: 'Dental X-ray Equipment Familiarity',
    category: 'Medical Imaging',
    description: 'Familiarity assisting routine dental radiography workflows according to assigned duties.',
    icon: 'tooth',
  },
  {
    id: 'workflow-support',
    label: 'Routine Imaging Workflow Support',
    category: 'Medical Imaging',
    description: 'Keeping routine daily imaging processes structured, timely, and clearly documented.',
    icon: 'flow',
  },
  {
    id: 'room-support',
    label: 'Radiology Room Support',
    category: 'Medical Imaging',
    description: 'Maintaining an organized radiology room environment ready for smooth patient flow.',
    icon: 'hospital',
  },
  {
    id: 'communication',
    label: 'Patient Communication',
    category: 'Patient Care',
    description: 'Explaining imaging steps calmly and clearly so patients feel informed and reassured.',
    icon: 'chat',
  },
  {
    id: 'positioning',
    label: 'Positioning Assistance',
    category: 'Patient Care',
    description: 'Supporting patients gently and accurately through the imaging process.',
    icon: 'compass',
  },
  {
    id: 'comfort',
    label: 'Patient Comfort-Focused Care',
    category: 'Patient Care',
    description: 'Prioritizing dignity, patience, and comfort throughout every routine interaction.',
    icon: 'heart',
  },
  {
    id: 'safety',
    label: 'Workplace Safety Practices',
    category: 'Patient Care',
    description: 'Consistent adherence to established safety practices in the radiology department.',
    icon: 'shield',
  },
  {
    id: 'teamwork',
    label: 'Team Coordination',
    category: 'Professional Skills',
    description: 'Collaborating closely with hospital and clinical staff for cohesive patient service.',
    icon: 'users',
  },
  {
    id: 'punctuality',
    label: 'Punctuality',
    category: 'Professional Skills',
    description: 'Dependable attendance and disciplined scheduling across routine hospital duties.',
    icon: 'clock',
  },
  {
    id: 'detail',
    label: 'Attention to Detail',
    category: 'Professional Skills',
    description: 'Careful focus on instructions, room readiness, and organized workflow execution.',
    icon: 'target',
  },
  {
    id: 'equipment',
    label: 'Basic Equipment Awareness',
    category: 'Professional Skills',
    description: 'Responsible handling awareness for CR and dental imaging room equipment.',
    icon: 'cpu',
  },
];

export interface EducationItem {
  qualification: string;
  institution?: string;
  year: string;
  tag: string;
}

export const EDUCATION: EducationItem[] = [
  {
    qualification: 'Master of Arts (M.A.)',
    institution: 'University of Lucknow',
    year: '2024',
    tag: 'Postgraduate',
  },
  {
    qualification: 'Bachelor of Arts (B.A.)',
    year: '2021',
    tag: 'Undergraduate',
  },
  {
    qualification: 'Diploma in X-Ray Technician',
    institution: 'Dristi Institute, Raebareli',
    year: '2021',
    tag: 'Radiology',
  },
  {
    qualification: 'ITI – Fitter Trade',
    institution: 'Chaudhary Deen Dayal Patel, Raebareli',
    year: '2020',
    tag: 'Technical Trade',
  },
  {
    qualification: 'Diploma in Computer Applications (DCA)',
    year: '2018',
    tag: 'Computer',
  },
  {
    qualification: 'Course on Computer Concepts (CCC)',
    year: 'October 2018',
    tag: 'Computer',
  },
  {
    qualification: 'Intermediate',
    institution: 'U.P. Board',
    year: '2017',
    tag: 'Secondary',
  },
  {
    qualification: 'High School',
    institution: 'U.P. Board',
    year: '2015',
    tag: 'Secondary',
  },
];

export interface ShowcaseItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  scope: string;
}

export const TECH_SHOWCASE: ShowcaseItem[] = [
  {
    id: 'cr-xray',
    index: '01',
    title: 'CR X-Ray Equipment',
    subtitle: 'Computed Radiography Systems',
    description:
      'Interactive 3D representation of a Computed Radiography reader and upright bucky stand used in routine hospital imaging environments.',
    scope: 'Workflow Support Context',
  },
  {
    id: 'dental-xray',
    index: '02',
    title: 'Dental X-Ray Equipment',
    subtitle: 'Intraoral Imaging Support',
    description:
      'Interactive 3D representation of an articulated dental X-ray arm and tubehead designed for focused oral radiography workflows.',
    scope: 'Equipment Familiarity',
  },
  {
    id: 'radiology-room',
    index: '03',
    title: 'Radiology Imaging Room',
    subtitle: 'Organized Clinical Environment',
    description:
      'A calm, structured radiology room built around patient comfort, safe working practices, and smooth coordination with hospital teams.',
    scope: 'Room Support Context',
  },
  {
    id: 'imaging-workflow',
    index: '04',
    title: 'Medical Imaging Workflow',
    subtitle: 'Precision & Patient Guidance',
    description:
      'Abstract 3D representation of alignment, organized sequencing, and calm step-by-step communication that supports reliable routine workflows.',
    scope: 'Illustrative Visual',
  },
];
