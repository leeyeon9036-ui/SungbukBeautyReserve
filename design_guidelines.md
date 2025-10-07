# Design Guidelines: 성북구 대학생 미용실 예약 대행 서비스

## Design Approach

**Selected Approach:** Reference-Based (Modern Korean Service Platforms + Airbnb-inspired)

Drawing inspiration from clean, student-friendly Korean web services and modern booking platforms. The design should feel approachable, trustworthy, and efficient while maintaining a youthful energy appropriate for university students.

**Key Design Principles:**
- Clean, organized forms with clear visual hierarchy
- Friendly, approachable aesthetic for student audience
- Professional trust indicators for service credibility
- Mobile-first responsive design
- Efficient information processing with clear CTAs

---

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary: 240 70% 55% (Vibrant blue - trust and reliability)
- Secondary: 280 60% 65% (Soft purple - creativity and style)
- Accent: 340 80% 60% (Coral pink - energy and youth)
- Background: 240 20% 98% (Off-white)
- Surface: 0 0% 100% (Pure white for cards/forms)
- Text Primary: 240 30% 20% (Deep blue-gray)
- Text Secondary: 240 15% 45% (Medium gray)

**Dark Mode:**
- Primary: 240 70% 60%
- Secondary: 280 50% 70%
- Accent: 340 70% 65%
- Background: 240 30% 8%
- Surface: 240 20% 12%
- Text Primary: 240 10% 95%
- Text Secondary: 240 10% 70%

### B. Typography

**Font Families:**
- Primary: 'Noto Sans KR' (via Google Fonts CDN) - Clean, highly legible for Korean text
- Secondary: 'Inter' (via Google Fonts CDN) - For numbers and English text
- Accent: 'Noto Sans KR' Medium/Bold - For headings

**Type Scale:**
- Hero Heading: text-4xl lg:text-6xl font-bold (36px → 60px)
- Section Heading: text-3xl lg:text-4xl font-bold (30px → 36px)
- Subsection: text-xl lg:text-2xl font-semibold (20px → 24px)
- Body Large: text-lg (18px)
- Body: text-base (16px)
- Body Small: text-sm (14px)
- Caption: text-xs (12px)

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Micro spacing: gap-2, p-2 (8px)
- Standard spacing: gap-4, p-4 (16px)
- Section spacing: py-12 md:py-20 lg:py-24
- Container padding: px-4 md:px-6 lg:px-8

**Grid System:**
- Single column for mobile (default)
- Form sections: 2 columns on md+ for compact field grouping
- Admin tables: Full-width responsive tables with horizontal scroll on mobile

**Container Widths:**
- Main content: max-w-6xl mx-auto
- Form sections: max-w-4xl mx-auto
- Text content: max-w-2xl

---

## Component Library

### Navigation
- Sticky header with logo, service name, and admin login link
- Height: h-16 md:h-20
- Background: backdrop-blur with bg-white/90 dark:bg-gray-900/90
- Shadow on scroll: shadow-sm

### Hero Section
**Layout:**
- Split layout: Image left (60%) + Content right (40%) on desktop
- Stacked on mobile: Image top, content below
- Height: min-h-[500px] md:min-h-[600px] (not forced 100vh)

**Content:**
- Main headline emphasizing student-focused service
- Subheading explaining the booking proxy service
- Trust indicators (e.g., "성북구 대학생 전용", "빠른 예약 대행")
- Scroll indicator to form

**Image:**
- Modern hair salon interior or stylish haircut result
- Overlay: gradient from transparent to background color
- Alt text: "성북구 대학생 미용실 예약 서비스 이미지"

### Form Components

**Two-Section Form Design:**

**예약 정보 (Reservation Info) Section:**
- Card-style container with subtle shadow
- 2-column grid on md+ screens: Left column (date, time, name, phone) / Right column (school, student ID, email)
- Single column on mobile
- Section header with icon
- Grouped with rounded-lg border and p-6

**Fields:**
- Date picker: Calendar input with Korean locale
- Time slots: Dropdown with 30-minute intervals (09:00 - 18:00)
- Text inputs: Consistent height (h-11), rounded-md borders
- Labels: font-medium text-sm mb-1.5

**요구사항 (Requirements) Section:**
- Similar card styling to 예약 정보
- Combo boxes for: Location (성북구 동 단위), Price range, Stylist gender, Stylist age
- Dropdown styling: Consistent with form inputs, chevron icon
- Text area for style preferences: h-24, resize-none
- Photo upload: Drag-and-drop area with dashed border, preview thumbnails
- File upload zone: min-h-32, hover state with background color shift

**Location Dropdown Options:**
- 성북동, 삼선동, 동선동, 돈암동, 안암동, 보문동, 정릉동, 길음동, 종암동, 월곡동, 장위동, 석관동

**Submit Button:**
- Full-width on mobile, auto-width (min-w-48) on desktop
- Primary color background
- Height: h-12
- Position: Centered below form sections with mt-8

### Advertiser Section (광고주 모집)

**Layout:**
- Background: Subtle gradient or colored section to differentiate from main form
- 2-column layout on lg+: Left (CTA/info) + Right (form)
- py-16 md:py-24 spacing

**Content:**
- Bold heading: "배너 광고주 모집"
- Value proposition for advertisers
- Simple 4-field form: 기업명, 대표자명, 전화번호, 이메일
- Secondary button style for submit

### Admin Dashboard

**Login Page:**
- Centered card: max-w-md mx-auto mt-20
- Username and password fields
- Simple, clean design
- Error messages below inputs

**Dashboard Layout:**
- Sidebar navigation or tabs: 예약 신청 / 광고 신청
- Data tables with alternating row colors
- Action buttons: View details, filter, export
- Empty state illustrations when no data

**Tables:**
- Responsive: Horizontal scroll on mobile, full view on desktop
- Sticky header row
- Zebra striping: even:bg-gray-50 dark:even:bg-gray-800
- Hover states on rows
- Column widths: Adjust based on content (name shorter, requirements longer)

### Footer
- 3-column layout on lg+: About / Contact / Legal
- Single column on mobile
- Background: bg-gray-100 dark:bg-gray-900
- Padding: py-12

---

## Animations & Interactions

**Minimal Animation Strategy:**
- Form inputs: Subtle focus ring transition (transition-colors duration-200)
- Buttons: Scale on hover (hover:scale-105), no other animations
- Page transitions: None
- Scroll animations: None (keep it simple)

---

## Images

**Hero Section:**
- Large hero image (60% width on desktop, full-width on mobile)
- Image description: Modern, well-lit hair salon interior with contemporary styling chairs OR close-up of a stylish haircut result for young adults
- Placement: Left side on desktop, top on mobile
- Treatment: Subtle gradient overlay on right edge blending into content area
- Size: Minimum 1200x800px, optimized for web

**Optional Supporting Images:**
- Before/After style examples in a gallery below the form
- Trust badges/partner logos if applicable

---

## Accessibility & Responsiveness

- All form inputs with proper labels and aria-labels
- Color contrast ratio: Minimum 4.5:1 for text
- Focus indicators: 2px ring with primary color
- Keyboard navigation: Full support
- Mobile breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch targets: Minimum 44x44px on mobile

---

## Korean Language Considerations

- Font weight: Prefer Medium (500) or SemiBold (600) for better readability of Hangul
- Line height: 1.6-1.7 for Korean text blocks (leading-relaxed)
- Letter spacing: Default (no tracking adjustments needed for Noto Sans KR)
- Placeholder text: Light gray but readable
- Error messages: Red text with supporting icons