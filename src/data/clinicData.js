export const CLINIC_INFO = {
  name: "Aura Dental & Maxillofacial Aesthetics",
  shortName: "Aura Dental",
  phone: "+91 98450 12345",
  whatsappNumber: "919845012345",
  email: "care@auradentalclinic.com",
  address: "84, 100 Feet Road, 12th Main, Indiranagar, Bengaluru 560038",
  landmark: "Metro Pillar 104, Valet Parking",
  heroImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200",
  timings: {
    weekdays: "Mon–Sat: 09:00–13:00 & 16:00–20:30",
    sunday: "Sun: 10:00–14:00 (Emergency)",
  },
  rating: {
    score: "4.9",
    reviewsCount: "486+",
    platform: "Google Maps",
  },
};

export const TREATMENTS = [
  {
    id: "dental-implants",
    title: "Dental Implants & Prosthetics",
    duration: "45–60 mins",
    recovery: "Same-day activity",
    category: "Surgical",
    system: "Nobel Biocare & Straumann",
    description: "Replace missing teeth with 3D computer-guided titanium or zirconia implants and custom screw-retained crowns.",
    features: [
      "Computer-guided flapless placement",
      "Immediate provisional loading",
      "Bone grafting & sinus lift",
    ],
  },
  {
    id: "root-canal",
    title: "Painless Root Canal Treatment (RCT)",
    duration: "40 mins (1 visit)",
    recovery: "Immediate relief",
    category: "Endodontics",
    system: "Zeiss Dental Microscope",
    description: "Single-sitting rotary endodontics using digital apex locators, rubber dam isolation, and computerized wand anesthesia.",
    features: [
      "Digital apex locator precision",
      "Rubber dam sterility protocol",
      "Warm vertical obturation seal",
    ],
  },
  {
    id: "clear-aligners",
    title: "Clear Aligners & Orthodontics",
    duration: "6–14 months",
    recovery: "Zero downtime",
    category: "Orthodontics",
    system: "iTero 5D Digital Scan",
    description: "Gradual, removable tooth alignment mapped in 3D before treatment starts—no metal brackets or dietary restrictions.",
    features: [
      "3D outcome simulation on Day 1",
      "Medical-grade BPA-free trays",
      "Bi-monthly progress tracking",
    ],
  },
  {
    id: "cosmetic-veneers",
    title: "Porcelain E-Max Veneers",
    duration: "2 visits (5 days)",
    recovery: "Immediate",
    category: "Aesthetics",
    system: "0.3mm Lithium Disilicate",
    description: "Correct spacing, chipped edges, and intrinsic discoloration with minimal-prep ceramic veneers matched to natural enamel.",
    features: [
      "Digital Smile Design blueprint",
      "Minimal enamel preparation",
      "Natural light translucency",
    ],
  },
  {
    id: "teeth-whitening",
    title: "Clinical Laser Whitening",
    duration: "45 mins",
    recovery: "Immediate",
    category: "Preventive",
    system: "Philips Zoom WhiteSpeed",
    description: "LED-activated clinical whitening that lifts deep coffee, tea, and tobacco stains by up to 8 shades with desensitizing gel.",
    features: [
      "Enamel-safe pH balanced gel",
      "Post-care desensitizing seal",
      "Custom maintenance trays",
    ],
  },
  {
    id: "pediatric-care",
    title: "Pediatric & Preventive Care",
    duration: "30 mins",
    recovery: "Same-day",
    category: "Pediatric",
    system: "Fluoride & Sealants",
    description: "Gentle cavity prevention, pit-and-fissure sealants, and early arch guidance in a calm, child-friendly operatory.",
    features: [
      "Topical numbing before care",
      "Tooth-colored GIC restorations",
      "Early bite development check",
    ],
  },
];

export const DOCTORS = [
  {
    name: "Dr. Aarav Mehta",
    role: "Chief Dental Surgeon & Implantologist",
    degrees: "BDS, MDS — Oral & Maxillofacial Surgery",
    experience: "16 Years Clinical Practice",
    affiliations: "Alumnus, AIIMS New Delhi · Fellow, ICOI (USA)",
    bio: "Over 4,500 guided dental implant placements and full-mouth rehabilitations using minimally invasive flapless surgery.",
    specialties: ["Guided Implants", "Full Mouth Rehab", "Wisdom Tooth Surgery"],
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Dr. Sanjana Roy",
    role: "Endodontist & Cosmetic Dentist",
    degrees: "BDS, MDS — Conservative Dentistry & Endodontics",
    experience: "12 Years Clinical Practice",
    affiliations: "Digital Smile Design Specialist · Member, AACD",
    bio: "Specializes in single-sitting microscopic root canals and ultra-thin porcelain veneers calibrated to facial proportions.",
    specialties: ["Microscope RCT", "E-Max Veneers", "Laser Aesthetics"],
    image: "https://images.unsplash.com/photo-1594824813583-05452f36058b?auto=format&fit=crop&q=80&w=800",
  },
];

export const SMILE_TRANSFORMATIONS = [
  {
    id: "trans-1",
    title: "Diastema Closure with 6 E-Max Veneers",
    treatmentType: "Smile Makeover",
    duration: "2 visits / 5 days",
    patientProfile: "28 yrs · Midline Spacing",
    clinicalSummary: "Closed central diastema and restored worn incisal edges using 6 minimal-prep lithium disilicate veneers in shade BL2.",
    beforeImg: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
    afterImg: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&q=80&w=800",
    outcomes: [
      "Midline gap closed without braces",
      "Natural enamel translucency",
      "Healthy gingival margin contour",
    ],
  },
  {
    id: "trans-2",
    title: "Dual Central Incisor Nobel Implants",
    treatmentType: "Dental Implants",
    duration: "Immediate Provisional",
    patientProfile: "42 yrs · Anterior Trauma",
    clinicalSummary: "Replaced fractured central incisors via 3D-guided immediate implant placement and custom zirconia screw-retained crowns.",
    beforeImg: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800",
    afterImg: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
    outcomes: [
      "Full anterior biting function restored",
      "Symmetrical gum papilla architecture",
      "Manufacturer-backed titanium fixtures",
    ],
  },
  {
    id: "trans-3",
    title: "Anterior Crowding via Clear Aligners",
    treatmentType: "Invisible Aligners",
    duration: "9 months (18 trays)",
    patientProfile: "24 yrs · Class I Crowding",
    clinicalSummary: "Resolved lower and upper anterior crowding non-extraction using staged digital torque movements and enamel polishing.",
    beforeImg: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800",
    afterImg: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
    outcomes: [
      "Broad, symmetrical arch form",
      "Corrected deep overbite",
      "Zero extractions required",
    ],
  },
];

export const TECHNOLOGY_PILLARS = [
  {
    step: "01",
    title: "Class-B Autoclave Sterilization",
    subtitle: "European EN 13060 Standard",
    description: "Seven-stage vacuum steam decontamination. Every instrument is sealed in an individual chemical-indicator pouch opened chairside.",
    icon: "ShieldCheck",
    metrics: "134°C Vacuum",
  },
  {
    step: "02",
    title: "Digital 3D CBCT & Low-Dose OPG",
    subtitle: "Sub-Millimeter Bone Mapping",
    description: "In-house 3D Cone Beam CT imaging maps nerve pathways and bone density at up to 80% lower radiation than hospital CT.",
    icon: "Scan",
    metrics: "0.02 mSv Dose",
  },
  {
    step: "03",
    title: "Intraoral 3D Optical Scanners",
    subtitle: "No Putty Impression Trays",
    description: "Captures 6,000 frames per second to build true-color 3D models for crowns, veneers, and aligners in under 3 minutes.",
    icon: "Cpu",
    metrics: "12μm Accuracy",
  },
  {
    step: "04",
    title: "Computerized Wand Anesthesia",
    subtitle: "Pressure-Regulated Delivery",
    description: "Microprocessor-controlled flow delivers numbing solution below the pain threshold, eliminating syringe sting.",
    icon: "Sparkles",
    metrics: "99.4% Pain-Free",
  },
];

export const TESTIMONIALS = [
  {
    id: "review-1",
    name: "Pooja Subramanian",
    location: "Indiranagar, Bengaluru",
    rating: 5,
    treatment: "Dental Implants",
    text: "The computerized anesthesia meant I felt zero pain during my implant placement with Dr. Aarav Mehta. Everything from the 3D scan to the final crown was explained clearly.",
  },
  {
    id: "review-2",
    name: "Vikramaditya Rao",
    location: "Koramangala, Bengaluru",
    rating: 5,
    treatment: "Clear Aligners",
    text: "Finished my 8-month clear aligner plan with Dr. Sanjana Roy. The final alignment matched the Day-1 3D simulation, and WhatsApp scheduling saved me multiple calls.",
  },
  {
    id: "review-3",
    name: "Ananya Deshmukh",
    location: "Whitefield, Bengaluru",
    rating: 5,
    treatment: "Microscope RCT",
    text: "Messaged the WhatsApp line on Sunday morning with severe toothache and got a slot within 90 minutes. Dr. Sanjana completed the root canal in one 40-minute sitting.",
  },
];

export const FAQS = [
  {
    question: "Does Root Canal Treatment hurt?",
    answer: "No. Computerized wand anesthesia numbs the tooth below the pain threshold, and rotary microscopic instruments complete most root canals in a single 40-minute sitting.",
  },
  {
    question: "How does WhatsApp appointment booking work?",
    answer: "Submit your name, phone number, treatment, and preferred slot. WhatsApp opens with a pre-filled message addressed to our desk, and our coordinator confirms your chair time within 15 minutes.",
  },
  {
    question: "How much do Clear Aligners cost, and are EMIs available?",
    answer: "Pricing depends on crowding complexity (mild, moderate, or comprehensive). We offer 0% interest EMI plans across 6, 9, or 12 months with instant digital approval.",
  },
  {
    question: "How long do Dental Implants last?",
    answer: "With routine 6-month hygiene visits, Nobel Biocare and Straumann titanium implants are engineered to last a lifetime and carry manufacturer warranties.",
  },
  {
    question: "Can you handle sudden dental emergencies?",
    answer: "Yes. We hold daily priority slots for acute toothache, fractured teeth, and dislodged crowns. Message via WhatsApp or call +91 98450 12345 for same-day triage.",
  },
];
