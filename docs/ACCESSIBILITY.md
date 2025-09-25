# VieComfort Accessibility Components

A collection of React components and utilities designed for senior-friendly web applications, following WCAG guidelines.

## Components

### SkipLink

A hidden link that becomes visible when focused, allowing keyboard users to skip navigation.

```tsx
import { SkipLink } from '@/components/accessibility';

<SkipLink targetId="main-content" />
<main id="main-content">...</main>
```

Props:
- `targetId`: ID of the element to skip to
- `label`: Custom skip link text (default: "Skip to main content")
- `className`: Additional CSS classes

### LiveRegion

Announces content changes to screen readers.

```tsx
import { LiveRegion } from '@/components/accessibility';

<LiveRegion 
  message="Your changes have been saved"
  type="polite"  // or "assertive"
  atomic={true}
/>
```

Props:
- `message`: Text to announce
- `type`: "polite" or "assertive" (default: "polite")
- `atomic`: Whether to read entire content (default: true)
- `className`: Additional CSS classes

### AccessibleCard

A card component with proper ARIA roles and keyboard navigation.

```tsx
import { AccessibleCard } from '@/components/accessibility';

<AccessibleCard
  id="tutorial-card"
  title="Getting Started"
  description="Learn the basics of VieComfort"
  icon={BookOpen}
  iconColor="text-blue-600"
  status={{ label: 'New', state: 'info' }}
  action={{
    label: 'Start Tutorial',
    onClick: () => startTutorial(),
    variant: 'primary'
  }}
/>
```

Props:
- `id`: Unique identifier for ARIA labels
- `title`: Card heading
- `description`: Optional description
- `icon`: Lucide icon component
- `iconColor`: Tailwind color class
- `status`: Optional status indicator
- `action`: Optional primary action button
- `onKeyDown`: Custom keyboard handler
- `className`: Additional CSS classes

### AccessibleDialog

Modal dialog with focus trapping and keyboard navigation.

```tsx
import { AccessibleDialog } from '@/components/accessibility';

<AccessibleDialog
  id="help-dialog"
  title="Need Help?"
  isOpen={showHelp}
  onClose={() => setShowHelp(false)}
>
  <p>How can we assist you today?</p>
  <button onClick={requestSupport}>Contact Support</button>
</AccessibleDialog>
```

Props:
- `id`: Unique identifier for ARIA labels
- `title`: Dialog heading
- `isOpen`: Controls dialog visibility
- `onClose`: Close handler
- `children`: Dialog content
- `className`: Additional CSS classes

## Utilities

### Voice Feedback

```tsx
import { speak } from '@/components/accessibility';

speak("Your changes have been saved");
// With options
speak("Welcome!", {
  rate: 0.9,  // Slightly slower
  pitch: 1,
  volume: 1
});
```

### Keyboard Navigation

```tsx
import { handleKeyboardNavigation } from '@/components/accessibility';

const [currentIndex, setCurrentIndex] = useState(0);
const elements = getFocusableElements(containerRef.current);

<div onKeyDown={(e) => handleKeyboardNavigation(e, elements, currentIndex, setCurrentIndex)}>
  {/* Navigable content */}
</div>
```

### Focus Management

```tsx
import { setupModalFocus } from '@/components/accessibility';

useEffect(() => {
  return setupModalFocus(modalRef, isOpen, onClose);
}, [isOpen]);
```

### Status Announcements

```tsx
import { announceStatus } from '@/components/accessibility';

announceStatus("Loading complete", "status");
announceStatus("Error occurred", "alert");
```

## Best Practices

1. **Skip Links**
   - Always include at the top of your page
   - Target main content area
   - Visible on focus

2. **Focus Management**
   - Trap focus in modals
   - Restore focus when modals close
   - Provide clear focus indicators

3. **ARIA Labels**
   - Use descriptive labels
   - Include status updates
   - Mark decorative elements as `aria-hidden`

4. **Keyboard Navigation**
   - Support arrow keys
   - Include Home/End shortcuts
   - Clear focus indicators

5. **Voice Feedback**
   - Use for important actions
   - Keep messages clear and concise
   - Allow user control over speech rate

## Senior-Friendly Features

1. **Large Text**
   - Base font size: 18px
   - Clear hierarchy
   - High contrast ratios

2. **Touch Targets**
   - Minimum 44px height
   - Generous spacing
   - Clear hover/focus states

3. **Error Handling**
   - Clear error messages
   - Multiple recovery options
   - Direct support access

4. **Navigation**
   - Consistent layout
   - Clear breadcrumbs
   - Easy return paths

## Implementation Example

```tsx
import {
  SkipLink,
  LiveRegion,
  AccessibleCard,
  AccessibleDialog,
  speak,
  handleKeyboardNavigation,
} from '@/components/accessibility';

export default function SeniorFriendlyPage() {
  const [showHelp, setShowHelp] = useState(false);
  const [status, setStatus] = useState('');

  const handleAction = () => {
    speak('Processing your request');
    setStatus('Working on it...');
    // Handle action...
  };

  return (
    <>
      <SkipLink targetId="main-content" />
      <LiveRegion message={status} />

      <main id="main-content" tabIndex={-1}>
        <h1>Welcome to VieComfort</h1>

        <AccessibleCard
          id="help-card"
          title="Need Assistance?"
          description="We're here to help you get started"
          action={{
            label: "Get Help",
            onClick: () => setShowHelp(true)
          }}
        />

        <AccessibleDialog
          id="help-dialog"
          title="How Can We Help?"
          isOpen={showHelp}
          onClose={() => setShowHelp(false)}
        >
          <p>Choose an option below:</p>
          <button onClick={handleAction}>
            Call Support
          </button>
        </AccessibleDialog>
      </main>
    </>
  );
}
```

## Testing

1. **Screen Readers**
   - Test with VoiceOver (Mac)
   - Test with NVDA (Windows)
   - Verify announcements

2. **Keyboard Navigation**
   - Tab through all elements
   - Test arrow key navigation
   - Verify focus trapping

3. **Voice Feedback**
   - Test speech synthesis
   - Verify clarity
   - Check timing

4. **High Contrast**
   - Test color contrast
   - Verify readability
   - Check focus indicators