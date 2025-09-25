# VieComfort Stage 2 Wireframes

## 1. Navigation Structure

```
📱 Mobile Nav
├── Menu Icon
├── Logo
└── Login/Profile

🖥️ Desktop Nav
├── Logo
├── Primary Nav
│   ├── Home
│   ├── Pricing
│   ├── About
│   └── Contact
├── Auth Nav
│   ├── Login
│   └── Start Free Trial
└── Dashboard Nav (logged in)
    ├── Support
    ├── Resources
    ├── Alerts
    └── Settings
```

## 2. Page Layouts

### Home Page (Pre-auth)
```
┌─────────────────────┐
│      Navigation     │
├─────────────────────┤
│    Hero Section     │
│ ┌─────────────────┐ │
│ │   Headline      │ │
│ │   Subheadline   │ │
│ │   CTA Button    │ │
│ └─────────────────┘ │
├─────────────────────┤
│   Value Props (3)   │
├─────────────────────┤
│    How It Works     │
├─────────────────────┤
│    Testimonials     │
└─────────────────────┘
```

### Dashboard (Post-auth)
```
┌─────────────────────┐
│      Nav + User     │
├────────┬────────────┤
│        │            │
│  Side  │  Welcome   │
│  Nav   │            │
│        ├────────────┤
│        │            │
│        │  Quick     │
│        │  Actions   │
│        │            │
│        ├────────────┤
│        │            │
│        │  Recent    │
│        │  Activity  │
│        │            │
└────────┴────────────┘
```

### Support Hub
```
┌─────────────────────┐
│      Nav + User     │
├────────┬────────────┤
│        │    Get     │
│  Side  │   Support  │
│  Nav   │            │
│        ├────────────┤
│        │ ┌────────┐ │
│        │ │ Phone  │ │
│        │ └────────┘ │
│        │ ┌────────┐ │
│        │ │ Video  │ │
│        │ └────────┘ │
│        │ ┌────────┐ │
│        │ │ Email  │ │
│        │ └────────┘ │
└────────┴────────────┘
```

## 3. Key User Flows

### New User Journey
```mermaid
graph TD
    A[Landing Page] --> B[Trial Signup]
    B --> C[Create Account]
    C --> D[Welcome Tour]
    D --> E[Profile Setup]
    E --> F[Dashboard]
    
    style A fill:#f9f,stroke:#333,stroke-width:2px
    style F fill:#bbf,stroke:#333,stroke-width:2px
```

### Support Request Flow
```mermaid
graph TD
    A[Dashboard] --> B[Support Hub]
    B --> C{Support Type}
    C --> D[Phone]
    C --> E[Video]
    C --> F[Email]
    D --> G[Call Now]
    E --> H[Schedule]
    F --> I[Submit Ticket]
    
    style A fill:#bbf,stroke:#333,stroke-width:2px
    style G,H,I fill:#bfb,stroke:#333,stroke-width:2px
```

## 4. Component Library

### Buttons
```
Primary:   [Get Started]
Secondary: [Learn More]
Tertiary:  [View Details]
```

### Cards
```
┌──────────────────┐
│    Card Title    │
├──────────────────┤
│                  │
│    Card Body     │
│                  │
├──────────────────┤
│    Card Action   │
└──────────────────┘
```

### Alerts
```
┌─────────────────────┐
│ ⚠️ Alert Message    │
└─────────────────────┘

┌─────────────────────┐
│ ✅ Success Message  │
└─────────────────────┘
```

## 5. Responsive Breakpoints

```css
Mobile:  < 640px
Tablet:  640px - 1024px
Desktop: > 1024px
```

## 6. Color Scheme

```css
Primary:   #4F46E5 (Indigo)
Secondary: #10B981 (Emerald)
Accent:    #F59E0B (Amber)
Text:      #111827 (Gray 900)
```