# Aura Dental & Maxillofacial Aesthetics — Landing Page

A modern, high-converting, fully responsive single-page dental clinic landing page built with **React**, **Tailwind CSS**, and **Lucide Icons**.

## 🎨 Design System
- **Background**: Ivory / Soft warm-white (`#FBFBFA` / `#F8F9FA`)
- **Primary Accents**: Deep surgical sage / forest green (`#1B382B` & `#1E3D34`)
- **Card Surfaces**: Champagne / Warm beige (`#F3EFEA`)
- **Typography**: Crisp slate-charcoal (`#1A202C`)
- **Borders**: Sharp editorial borders (`border-stone-200` / `border-stone-300`)
- **Type Pairing**: Editorial serif headlines (*Playfair Display* & *Instrument Serif*) paired with crisp sans-serif body (*Plus Jakarta Sans*).

## 🚀 Key Features

1. **Interactive WhatsApp Appointment Booking Flow**:
   - Inputs: Full Name, WhatsApp Number, Treatment selection, Preferred Date, and Time Slot (Morning / Afternoon / Evening).
   - Validation & URL compilation: Generates structured, pre-formatted URL-encoded WhatsApp text:
     ```
     Hi Aura Dental & Maxillofacial Aesthetics, I want to book an appointment:
     • Name: [Name]
     • Phone: [Phone]
     • Treatment: [Treatment]
     • Preferred Date: [Date]
     • Time Slot: [Slot]
     Please confirm my booking.
     ```
   - Automatically redirects via `window.open()` to `https://wa.me/91XXXXXXXXXX?text=...`
   - Clean in-app confirmation screen with booking receipt, re-open trigger, and HIPAA/NABH privacy note.

2. **Full Section Architecture**:
   - **Top Announcement Bar & Sticky Header**: Clinic hours, emergency helpline, Indiranagar location indicator, valet parking badge, logo, and quick CTA.
   - **Hero Section**: Editorial headline, trust proof strip (5,000+ Happy Smiles, 4.9/5 Google Maps badge, Wand anesthesia callout), dual CTAs, and an inline 30-second quick-booking card.
   - **Specialized Treatments Grid**: Procedures (Implants, Painless RCT, Clear Aligners, E-Max Veneers, Laser Whitening, Pediatric Care) with duration, recovery timeline, and direct WhatsApp enquiry.
   - **Doctor & Specialist Profile**: AIIMS alumni credentials (BDS, MDS Oral & Maxillofacial Surgery and Endodontics), hospital affiliations, 28+ years combined experience, and ethical "No Over-Treatment" pledge.
   - **Interactive Smile Transformations**: Drag-to-compare before-and-after slider with clinical case summaries and treatment filters.
   - **Technology & Sterilization Standards**: 4-pillar trust badges (European EN 13060 Class-B Autoclave, Digital 3D CBCT/OPG, Intraoral 3D Scanners, Computerized Wand Anesthesia).
   - **Patient Testimonials**: 3-column verified Google Maps reviews grid with 5-star ratings and treatment tags.
   - **Interactive FAQ Accordion**: Common patient questions regarding pain, aligner EMI plans, emergency triage, and WhatsApp reservations.
   - **Final Booking Strip & Comprehensive Footer**: Working hours batches, valet parking note, Google Maps direct route button, direct contacts.
   - **Sticky Mobile WhatsApp Button**: Floating bottom-right action button with live pulse dot and quick appointment trigger.

## 🛠️ Running the Application

### Development Server:
```bash
npm run dev
```

### Production Build:
```bash
npm run build
```

### Preview Production Build:
```bash
npm run preview
```

## ⚙️ Configuration
To customize the clinic name, WhatsApp telephone number, address, or treatment roster, edit:
- `src/data/clinicData.js`
