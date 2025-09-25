'use client';

import { useState, useCallback } from 'react';
import { useVoice } from '@/context/VoiceContext';

interface ValidationRules {
  [key: string]: {
    validate: (value: string) => boolean;
    message: string;
  };
}

interface ValidationState {
  [key: string]: {
    isValid: boolean;
    message: string;
  };
}

export function useFormValidation(rules: ValidationRules) {
  const [validationState, setValidationState] = useState<ValidationState>({});
  const { speak } = useVoice();

  const validateField = useCallback((fieldName: string, value: string) => {
    if (!rules[fieldName]) return true;

    const isValid = rules[fieldName].validate(value);
    const message = isValid ? '' : rules[fieldName].message;

    setValidationState(prev => ({
      ...prev,
      [fieldName]: { isValid, message }
    }));

    if (!isValid) {
      speak(rules[fieldName].message, 'high');
    }

    return isValid;
  }, [rules, speak]);

  const validateAllFields = useCallback((values: { [key: string]: string }) => {
    const newValidationState: ValidationState = {};
    let isFormValid = true;
    const errors: string[] = [];

    Object.entries(rules).forEach(([fieldName, rule]) => {
      const value = values[fieldName] || '';
      const isValid = rule.validate(value);
      const message = isValid ? '' : rule.message;
      
      newValidationState[fieldName] = { isValid, message };
      
      if (!isValid) {
        isFormValid = false;
        errors.push(message);
      }
    });

    setValidationState(newValidationState);

    if (!isFormValid) {
      speak(`Please correct the following: ${errors.join('. ')}`, 'high');
    }

    return isFormValid;
  }, [rules, speak]);

  return {
    validationState,
    validateField,
    validateAllFields
  };
}