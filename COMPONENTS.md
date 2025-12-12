# Component Documentation

Detailed documentation of all reusable components in the Elegance Events website.

## Table of Contents
1. [Navigation](#navigation)
2. [HeroSection](#herosection)
3. [ServicesSection](#servicessection)
4. [PackagesSection](#packagessection)
5. [PortfolioSection](#portfoliosection)
6. [TestimonialSection](#testimonialsection)
7. [ContactSection](#contactsection)
8. [Footer](#footer)
9. [Custom Hooks](#custom-hooks)

---

## Navigation

**File**: `src/components/Navigation.tsx`

Fixed header navigation component with smooth scrolling and call-to-action button.

### Features
- Fixed position at top of page
- Glass effect styling
- Responsive logo
- Navigation links with smooth scroll
- "Book Now" CTA button
- Active state on scroll

### Props
```typescript
interface NavProps {
  onNavClick?: (href: string) => void;
}
```

### Usage
```tsx
<Navigation onNavClick={(href) => console.log(href)} />
```

### Accessibility
- Semantic `<nav>` element with `role="navigation"`
- ARIA label: `aria-label="Main navigation"`
- All links keyboard accessible
- Visible focus indicators

---

## HeroSection

**File**: `src/components/HeroSection.tsx`

Hero section with headline, subheading, CTA buttons, and statistics.

### Features
- Animated gradient background
- Eye-catching headline with text gradient
- Two CTA buttons (primary and secondary)
- Statistics counter
- Scroll indicator with animation
- Responsive layout
- Decorative SVG illustration

### Content
- Main heading with gradient text
- Subheading and description
- "Explore Packages" button
- "Get Free Consultation" button
- 3 statistics (Happy Couples, Years Experience, Satisfaction Rate)

### Accessibility
- Proper heading hierarchy (h1)
- Color contrast compliant
- Keyboard navigation support
- Semantic HTML

---

## ServicesSection

**File**: `src/components/ServicesSection.tsx`

Displays 6 wedding planning services with hover effects.

### Features
- Grid layout (1 col mobile, 2 cols tablet, 3 cols desktop)
- Service cards with icons (emoji)
- Hover scale animation
- Scroll-triggered fade-in animation
- Border and shadow effects on hover

### Services Displayed
1. Wedding Planning
2. Design & Decoration
3. Catering & Menu
4. Photography
5. Entertainment
6. Logistics

### Custom Hook Usage
- Uses `useScrollAnimation` for intersection observer

### Accessibility
- Semantic section element
- Proper heading hierarchy
- Sufficient color contrast
- Interactive elements have hover states

---

## PackagesSection

**File**: `src/components/PackagesSection.tsx`

Pricing packages with features and selection functionality.

### Features
- 3 pricing tiers (Intimate, Signature, Grand Celebration)
- "Popular" badge on Signature package
- Feature lists with checkmarks
- Selection state management
- Scroll to contact form when package selected
- Hover scale effect
- Gradient background for popular package

### Packages
| Name | Price | Guests | Highlighted |
|------|-------|--------|-------------|
| Intimate | $3,000 | 50 | No |
| Signature | $8,000 | 150 | Yes |
| Grand Celebration | $15,000 | Unlimited | No |

### State Management
```typescript
const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
```

### Accessibility
- Semantic buttons with aria-labels
- Keyboard navigable
- Color contrast on all text
- Focus indicators on buttons

---

## PortfolioSection

**File**: `src/components/PortfolioSection.tsx`

Gallery grid showcasing recent wedding projects.

### Features
- 6 portfolio items in responsive grid
- Hover overlay with details
- Color gradient backgrounds
- Staggered animation on scroll
- Guest count and year display
- Category tags

### Portfolio Items
```typescript
interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  guests: number;
  year: number;
  colors: string[];
}
```

### Displayed Projects
1. Garden Elegance (120 guests, 2024)
2. Urban Romance (250 guests, 2024)
3. Seaside Dreams (85 guests, 2024)
4. Rustic Charm (180 guests, 2023)
5. Winter Wonderland (300 guests, 2023)
6. Spring Blossom (150 guests, 2023)

### Accessibility
- Semantic section and article elements
- Hover states for cursor users
- Keyboard accessible
- Descriptive alt text for images

---

## TestimonialSection

**File**: `src/components/TestimonialSection.tsx`

Customer testimonials with ratings and trust metrics.

### Features
- 4 testimonial cards in 2x2 grid
- 5-star rating system
- Customer quote and details
- Trust metrics section
- Smooth hover effects
- Scroll-triggered animation

### Testimonial Cards
```typescript
interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  rating: number;
}
```

### Data Structure
- All 4 testimonials have 5-star ratings
- Includes couple names and wedding dates
- Real wedding experience quotes
- Trust badges (500+ couples, 4.9/5 rating, 15+ years, 98% referral)

### Accessibility
- Star ratings semantic
- Quoted text in quotes
- High contrast colors
- Screen reader friendly

---

## ContactSection

**File**: `src/components/ContactSection.tsx`

Contact form with validation and contact information.

### Features
- Two-column layout (info + form)
- Form validation
- Success message on submission
- Contact information (email, phone, address)
- Contact icons
- Responsive design
- Auto-reset form after submission

### Form Fields
- Name (required, text)
- Email (required, email)
- Phone (required, tel)
- Wedding Date (required, date)
- Number of Guests (required, select)
- Message (optional, textarea)

### Form Validation
```typescript
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  // Validates all required fields
  // Shows success message
  // Resets form
}
```

### Contact Information
- Email: hello@eleganceevents.com
- Phone: +1 (234) 567-890
- Address: 123 Wedding Avenue, Celebration City, ST 12345

### Accessibility
- Form labels properly associated with inputs
- Required field indicators
- Error handling with user feedback
- ARIA labels on form groups
- Keyboard navigation support
- Focus management

---

## Footer

**File**: `src/components/Footer.tsx`

Website footer with links and company information.

### Features
- 4-column layout (desktop)
- Company branding and description
- Quick links section
- Services list
- Contact information
- Copyright notice
- Footer links (Privacy, Terms, Accessibility)

### Sections
1. **Company Info** - Logo, name, description
2. **Quick Links** - Home, Services, Packages, Portfolio
3. **Services** - Links to service details
4. **Contact** - Email, phone, address

### Accessibility
- Semantic footer element
- Proper link hierarchy
- Sufficient color contrast
- Keyboard navigation

---

## Custom Hooks

### useScrollAnimation

**File**: `src/hooks/useScrollAnimation.ts`

Custom hook for triggering animations when elements enter viewport.

#### Features
- Uses Intersection Observer API
- Efficient performance (no scroll event listeners)
- Automatic cleanup
- Returns ref and visibility state

#### Usage
```typescript
const { ref, isVisible } = useScrollAnimation();

return (
  <div 
    ref={ref} 
    className={isVisible ? 'animate-fade-in-up' : 'opacity-0'}
  >
    Content
  </div>
);
```

#### Implementation
```typescript
export const useScrollAnimation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return { ref, isVisible };
};
```

---

## Global Styles

**File**: `src/styles/globals.css`

Global styles and utility classes using Tailwind CSS.

### Features
- Google Fonts integration (Playfair Display, Montserrat)
- Custom animations (fadeInUp, slideInLeft, pulse-slow)
- Focus indicators for accessibility
- Custom scrollbar styling
- Component layer utilities

### Custom Classes
- `.section-padding` - Responsive padding for sections
- `.container-custom` - Max-width container
- `.btn-primary` - Primary button style
- `.btn-secondary` - Secondary button style
- `.btn-small` - Small button variant
- `.glass-effect` - Glassmorphism styling

### Animations
- `fadeInUp` - 0.6s fade and slide up
- `slideInLeft` - 0.6s slide from left
- `pulse-slow` - Slow continuous pulse

---

## Type Definitions

**File**: `src/types/index.ts`

TypeScript interfaces for type safety.

```typescript
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  price?: string;
}

export interface Package {
  id: string;
  name: string;
  description: string;
  price: number;
  features: string[];
  highlighted?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image?: string;
}

export interface NavLink {
  id: string;
  label: string;
  href: string;
}
```

---

## Best Practices Applied

1. **Component Composition** - Small, focused components
2. **Props Interface** - Clear prop definitions with TypeScript
3. **Accessibility** - WCAG 2.1 compliance
4. **Performance** - Optimized renders, animations
5. **Responsive Design** - Mobile-first approach
6. **Reusability** - Generic components with customizable props
7. **Code Organization** - Clear folder structure
8. **Documentation** - Comprehensive comments

---

## Adding New Components

### Template
```typescript
// src/components/MyComponent.tsx
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface MyComponentProps {
  title: string;
  // Add your props here
}

export default function MyComponent({ title }: MyComponentProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      ref={ref}
      className={`section-padding ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
    >
      {/* Content */}
    </section>
  );
}
```

---

## Testing Components

### Manual Testing Checklist
- [ ] Component renders without errors
- [ ] Responsive on mobile/tablet/desktop
- [ ] Hover states work
- [ ] Keyboard navigation works
- [ ] Screen reader announces content
- [ ] Animations smooth
- [ ] Forms validate correctly
- [ ] Links work
- [ ] Colors have proper contrast

---

**For more information, see the main [README.md](./README.md)**
