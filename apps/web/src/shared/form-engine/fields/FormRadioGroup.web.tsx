
import React from 'react';
import { BaseFieldWrapper } from './BaseFieldWrapper.web';

interface RadioOption {
  label: string;
  value: string | number;
}

interface FormRadioGroupProps {
  value?: string | number;
  onChange: (value: string | number) => void;
  options?: RadioOption[];
  error?: string;
  name?: string;
}

export const FormRadioGroup: React.FC<FormRadioGroupProps> = ({
  value,
  onChange,
  options = [],
  error,
  name = 'form-radio-group',
}) => (
  <BaseFieldWrapper error={error}>
    <div role="radiogroup" style={styles.radioContainer}>
      {options.map((option) => {
        const isSelected = option.value === value;

        return (
          <label key={option.value} style={styles.radioOption}>
            <input
              type="radio"
              name={name}
              value={String(option.value)}
              checked={isSelected}
              onChange={() => onChange(option.value)}
              style={styles.radioInput}
            />

            <span
              aria-hidden="true"
              style={{
                ...styles.radioOuter,
                ...(isSelected ? styles.radioOuterSelected : {}),
              }}
            >
              {isSelected && <span style={styles.radioInner} />}
            </span>

            <span style={styles.inputText}>{option.label}</span>
          </label>
        );
      })}
    </div>
  </BaseFieldWrapper>
);

const styles: Record<string, React.CSSProperties> = {
  radioContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    minHeight: 48,
    gap: 12,
  },
  radioOption: {
    display: 'inline-flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
    cursor: 'pointer',
    userSelect: 'none',
  },
  radioInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
  radioOuter: {
    height: 18,
    width: 18,
    borderRadius: '50%',
    border: '1.5px solid #000',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    flexShrink: 0,
    boxSizing: 'border-box',
  },
  radioOuterSelected: {
    borderColor: '#000',
  },
  radioInner: {
    height: 9,
    width: 9,
    borderRadius: '50%',
    backgroundColor: '#000',
  },
  inputText: {
    color: '#0d0d0d',
    fontSize: 16,
  },
};
