# VieComfort Site Structure - Stage 2 (Service Portal)

## 1. Public Layer (Marketing)

### 1.1 Home (/)
- **Hero Section**
  - Headline: "Tech comfort for Boomers"
  - Sub-headline: [Value proposition]
  - Primary CTA: "Start Free Trial"
  - Secondary CTA: "See How It Works"
- **Social Proof**
  - Customer testimonials
  - Trust badges
  - Partner logos
- **Features Grid**
  - Tech Support
  - Cyber Guardian
  - Digital Bootcamps
- **How It Works**
  - Step-by-step process
  - Animated illustrations
  - Video demo

### 1.2 Pricing (/pricing)
- **Plan Cards**
  - Basic ($9/mo)
  - Plus ($29/mo) [Highlighted]
  - Premium ($79/mo)
- **Feature Comparison Table**
- **Referral Banner**
  - "Get 20% off when family members join"
- **FAQ Section**

### 1.3 About Us (/about)
- **Mission Statement**
- **Team Section**
  - Photos with bios
  - "Why We Care" stories
- **Company Values**
- **Press Coverage**

### 1.4 Contact (/contact)
- **Support Options**
  - Email form
  - Phone hotline
  - Live chat widget
- **Office Hours**
- **Emergency Support Info**

## 2. Private Layer (Post-Auth)

### 2.1 Dashboard (/dashboard)
- **Quick Actions**
  - Request Support button
  - Join Next Bootcamp
  - View Latest Alert
- **Status Overview**
  - Plan details
  - Next billing date
  - Support credits remaining
- **Alert Feed**
  - Latest scam warnings
  - Action items
- **Quick Links**
  - Bootcamps
  - Support
  - Settings

### 2.2 Support Portal (/support)
- **Request Options**
  ```
  A. Immediate Phone Support
     - Display hotline number
     - Current wait time
     - Operating hours
  
  B. Schedule Video Call
     - Calendar integration
     - Time zone handling
     - Meeting preferences
  
  C. Email Ticket
     - Priority selection
     - Screenshot upload
     - Device details form
  ```
- **Support History**
- **Knowledge Base**

### 2.3 Learning Center (/learn)
- **Bootcamp Library**
  - Recorded sessions
  - Downloadable guides
  - Practice exercises
- **Live Sessions**
  - Upcoming schedule
  - Registration
  - Reminders setup
- **Progress Tracking**

### 2.4 Cyber Guardian (/security)
[Premium Only]
- **Threat Dashboard**
  - Active alerts
  - Risk level indicators
  - Action recommendations
- **Security Checklist**
  - Password health
  - 2FA status
  - Device security
- **Alert History**

### 2.5 Account Settings (/settings)
- **Profile Management**
  - Personal info
  - Family contacts
  - Communication preferences
- **Subscription**
  - Plan details
  - Payment methods
  - Billing history
- **Notifications**
  - Alert preferences
  - Email frequency
  - SMS options

## 3. Admin Portal (/admin)
[Internal Only]
- **CRM Dashboard**
  ```
  - Customer Overview
    - Plan status
    - Support history
    - Notes/preferences
  
  - Support Queue
    - Active tickets
    - Call logs
    - Follow-ups
  ```
- **Analytics**
  - MRR tracking
  - Churn metrics
  - CAC calculator
  - Usage statistics

## 4. Technical Integration Points

### 4.1 Authentication
- Supabase Auth
  - Email/password
  - Social login options
  - Password reset flow

### 4.2 Payment Processing
- Stripe Integration
  - Subscription management
  - Usage-based billing
  - Refund handling

### 4.3 Communication
- Email (Resend.com)
- SMS alerts
- Intercom chat
- Zoom API

### 4.4 Data Storage
- Supabase
  - User profiles
  - Support history
  - Security alerts
- Redis Cache
  - Session data
  - Quick lookups

## 5. User Flow Sequences

### 5.1 New User Onboarding
```mermaid
graph LR
    A[Landing Page] --> B[Trial Signup]
    B --> C[Stripe Checkout]
    C --> D[Account Creation]
    D --> E[Welcome Tour]
    E --> F[Dashboard]
```

### 5.2 Support Request Flow
```mermaid
graph LR
    A[Dashboard] --> B[Support Portal]
    B --> C{Choose Channel}
    C --> D[Phone]
    C --> E[Video]
    C --> F[Email]
    D --> G[Resolution]
    E --> G
    F --> G
```

## 6. Security Considerations
- Role-based access control
- PII data encryption
- Session management
- API rate limiting
- Audit logging