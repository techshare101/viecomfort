// Type definition for the priority levels in speech
type SpeechPriority = 'low' | 'medium' | 'high';

/**
 * Speaks text using the Web Speech API with priority levels
 * @param text The text to be spoken
 * @param priority Priority level for the speech (default: 'medium')
 */
export function speak(text: string, priority: SpeechPriority = 'medium') {
  if (typeof window === 'undefined') return; // Guard for SSR
  
  // Try to get the voice context from window
  const voiceContext = (window as any).__voiceContext;
  if (voiceContext?.speak) {
    voiceContext.speak(text, priority);
    return;
  }

  // Fallback to direct speech synthesis if context is not available
  try {
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Adjust volume based on priority
    switch (priority) {
      case 'high':
        utterance.volume = 1.0;
        break;
      case 'medium':
        utterance.volume = 0.8;
        break;
      case 'low':
        utterance.volume = 0.6;
        break;
    }

    window.speechSynthesis.cancel(); // Cancel any ongoing speech
    window.speechSynthesis.speak(utterance);
  } catch (error) {
    console.warn('Speech synthesis failed:', error);
  }
}

/**
 * Generates a unique ID for accessibility purposes
 * @param prefix Optional prefix for the ID
 */
export function generateId(prefix?: string): string {
  const uniquePart = Math.random().toString(36).substring(2, 9);
  return prefix ? `${prefix}-${uniquePart}` : uniquePart;
}

/**
 * Updates the aria-live region with a status message
 * @param message The message to announce
 */
export function announceStatus(message: string) {
  if (typeof document === 'undefined') return; // Guard for SSR

  // Try to find existing live region
  let liveRegion = document.querySelector('[aria-live="polite"]') as HTMLElement;
  
  // Create one if it doesn't exist
  if (!liveRegion) {
    liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.style.position = 'absolute';
    liveRegion.style.width = '1px';
    liveRegion.style.height = '1px';
    liveRegion.style.padding = '0';
    liveRegion.style.margin = '-1px';
    liveRegion.style.overflow = 'hidden';
    liveRegion.style.clip = 'rect(0, 0, 0, 0)';
    liveRegion.style.whiteSpace = 'nowrap';
    liveRegion.style.border = '0';
    document.body.appendChild(liveRegion);
  }

  liveRegion.textContent = message;
  speak(message, 'low');
}

/**
 * Handles keyboard navigation for a list of focusable elements
 * @param event Keyboard event
 * @param elements List of focusable elements
 * @param currentIndex Current focus index
 * @returns The new focus index
 */
export function handleKeyboardNavigation(
  event: KeyboardEvent,
  elements: HTMLElement[],
  currentIndex: number
): number {
  if (!elements.length) return currentIndex;

  let newIndex = currentIndex;

  switch (event.key) {
    case 'ArrowUp':
    case 'ArrowLeft':
      event.preventDefault();
      newIndex = currentIndex > 0 ? currentIndex - 1 : elements.length - 1;
      break;
    case 'ArrowDown':
    case 'ArrowRight':
      event.preventDefault();
      newIndex = currentIndex < elements.length - 1 ? currentIndex + 1 : 0;
      break;
    case 'Home':
      event.preventDefault();
      newIndex = 0;
      break;
    case 'End':
      event.preventDefault();
      newIndex = elements.length - 1;
      break;
  }

  elements[newIndex]?.focus();
  return newIndex;
}