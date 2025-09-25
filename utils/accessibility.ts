// Voice feedback utility
export const speak = (text: string, options?: SpeechSynthesisUtterance) => {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    if (options) {
      Object.assign(utterance, options);
    }
    window.speechSynthesis.speak(utterance);
  }
};

// Handle keyboard navigation between elements
export const handleKeyboardNavigation = (
  e: React.KeyboardEvent,
  elements: HTMLElement[],
  currentIndex: number,
  setCurrentIndex: (index: number) => void
) => {
  const lastIndex = elements.length - 1;

  switch (e.key) {
    case 'ArrowRight':
    case 'ArrowDown':
      e.preventDefault();
      const nextIndex = currentIndex === lastIndex ? 0 : currentIndex + 1;
      elements[nextIndex]?.focus();
      setCurrentIndex(nextIndex);
      break;

    case 'ArrowLeft':
    case 'ArrowUp':
      e.preventDefault();
      const prevIndex = currentIndex === 0 ? lastIndex : currentIndex - 1;
      elements[prevIndex]?.focus();
      setCurrentIndex(prevIndex);
      break;

    case 'Home':
      e.preventDefault();
      elements[0]?.focus();
      setCurrentIndex(0);
      break;

    case 'End':
      e.preventDefault();
      elements[lastIndex]?.focus();
      setCurrentIndex(lastIndex);
      break;
  }
};

// Focus management for modals
export const setupModalFocus = (
  modalRef: React.RefObject<HTMLElement>,
  isOpen: boolean,
  onClose: () => void
) => {
  const previousFocus = document.activeElement as HTMLElement;

  const handleEscape = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  if (isOpen) {
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      previousFocus?.focus();
    };
  }
};

// Status announcement utility
export const announceStatus = (message: string, role: 'status' | 'alert' = 'status') => {
  const announcer = document.createElement('div');
  announcer.setAttribute('role', role);
  announcer.setAttribute('aria-live', role === 'alert' ? 'assertive' : 'polite');
  announcer.className = 'sr-only';
  announcer.textContent = message;

  document.body.appendChild(announcer);
  setTimeout(() => {
    document.body.removeChild(announcer);
  }, 3000);
};

// Generate unique IDs for ARIA labels
export const generateId = (prefix: string) => `${prefix}-${Math.random().toString(36).substr(2, 9)}`;

// Check if element is focusable
export const isFocusable = (element: HTMLElement): boolean => {
  if (element.getAttribute('tabindex') === '-1') return false;
  
  const tagName = element.tagName.toLowerCase();
  return (
    ['a', 'button', 'input', 'select', 'textarea'].includes(tagName) ||
    element.hasAttribute('tabindex')
  );
};

// Get all focusable elements within a container
export const getFocusableElements = (container: HTMLElement): HTMLElement[] => {
  const elements = container.querySelectorAll(
    'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  return Array.from(elements) as HTMLElement[];
};