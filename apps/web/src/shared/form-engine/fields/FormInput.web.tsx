
import React, { useState } from 'react';
import { BaseFieldWrapper } from './BaseFieldWrapper.web';

interface FormInputProps {
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: string;
  icon?: string;
  error?: string;
}

const iconSymbols: Record<string, string> = {
  mail: '✉',
  lock: '🔒',
  user: '♙',
  phone: '☎',
  eye: '◉',
  'eye-off': '◎',
};

export const FormInput: React.FC<FormInputProps> = ({
  value = '',
  onChange,
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  icon,
  error,
}) => {
  const [isPasswordHidden, setIsPasswordHidden] =
    useState(secureTextEntry);

  const inputType = secureTextEntry
    ? isPasswordHidden
      ? 'password'
      : 'text'
    : keyboardType === 'email-address'
      ? 'email'
      : keyboardType === 'phone-pad'
        ? 'tel'
        : keyboardType === 'numeric' || keyboardType === 'number-pad'
          ? 'number'
          : keyboardType === 'url'
            ? 'url'
            : 'text';

  return (
    <BaseFieldWrapper error={error}>
      <div style={styles.inputWrapper}>
        {icon ? (
          <span aria-hidden="true" style={styles.leftIcon}>
            {iconSymbols[icon] ?? icon}
          </span>
        ) : null}

        <input
          type={inputType}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          style={styles.input}
        />

        {secureTextEntry ? (
          <button
            type="button"
            onClick={() => setIsPasswordHidden((previous) => !previous)}
            aria-label={
              isPasswordHidden ? 'Show password' : 'Hide password'
            }
            aria-pressed={!isPasswordHidden}
            style={styles.rightIcon}
          >
            {isPasswordHidden ? '◉' : '◎'}
          </button>
        ) : null}
      </div>
    </BaseFieldWrapper>
  );
};

const styles: Record<string, React.CSSProperties> = {
  inputWrapper: {
    height: 48,
    width: '100%',
    borderBottom: '1px solid rgba(53, 50, 50, 0.2)',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    boxSizing: 'border-box',
  },
  leftIcon: {
    marginRight: 10,
    color: '#000',
    fontSize: 18,
    display: 'inline-flex',
    alignItems: 'center',
    flexShrink: 0,
  },
  input: {
    flex: 1,
    minWidth: 0,
    height: '100%',
    border: 'none',
    outline: 'none',
    backgroundColor: 'transparent',
    color: '#0d0d0d',
    fontSize: 16,
    fontFamily: 'inherit',
    padding: 0,
  },
  rightIcon: {
    marginLeft: 10,
    padding: 4,
    border: 'none',
    background: 'transparent',
    color: '#000',
    fontSize: 18,
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
};
