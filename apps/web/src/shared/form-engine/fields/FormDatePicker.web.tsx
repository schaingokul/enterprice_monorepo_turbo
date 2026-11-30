
import React from 'react';
import { Calendar } from 'lucide-react';
import { BaseFieldWrapper } from '../fields/BaseFieldWrapper.web';
import './FormDatePicker.web.css';

interface FormDatePickerProps {
  value?: string | null;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  min?: string;
  max?: string;
}

export const FormDatePicker: React.FC<FormDatePickerProps> = ({
  value,
  onChange,
  placeholder = 'Select Date',
  error,
  disabled = false,
  min,
  max,
}) => {
  return (
    <BaseFieldWrapper error={error}>
      <div className="form-date-picker">
        <input
          type="date"
          className="form-date-picker__input"
          value={value ?? ''}
          onChange={(event) => onChange(event.target.value)}
          aria-label={placeholder}
          aria-invalid={Boolean(error)}
          disabled={disabled}
          min={min}
          max={max}
        />

        <Calendar
          className="form-date-picker__icon"
          size={18}
          aria-hidden="true"
        />
      </div>
    </BaseFieldWrapper>
  );
};

export default FormDatePicker;
