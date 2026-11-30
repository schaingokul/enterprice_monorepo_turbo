
import React from 'react';
import { BaseFieldWrapper } from './BaseFieldWrapper.web';

interface FormSwitchProps {
  label?: string;
  value?: boolean;
  onChange: (value: boolean) => void;
  error?: string;
}

export const FormSwitch: React.FC<FormSwitchProps> = ({
  label,
  value,
  onChange,
  error,
}) => (
  <BaseFieldWrapper error={error}>
    <div style={styles.switchRow}>
      <span style={styles.inputText} title={label}>
        {label}
      </span>

      <label style={styles.switchContainer}>
        <input
          type="checkbox"
          role="switch"
          checked={!!value}
          onChange={(event) => onChange(event.target.checked)}
          aria-label={label || 'Toggle setting'}
          style={styles.hiddenInput}
        />

        <span
          aria-hidden="true"
          style={{
            ...styles.track,
            backgroundColor: value ? '#4CD964' : '#3E3E3E',
          }}
        >
          <span
            style={{
              ...styles.thumb,
              transform: value ? 'translateX(18px)' : 'translateX(2px)',
            }}
          />
        </span>
      </label>
    </div>
  </BaseFieldWrapper>
);

const styles: Record<string, React.CSSProperties> = {
  switchRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 48,
    width: '100%',
    gap: 12,
  },
  inputText: {
    color: '#0d0d0d',
    fontSize: 14,
    flex: 1,
    minWidth: 0,
    paddingRight: 12,
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflowWrap: 'anywhere',
  },
  switchContainer: {
    position: 'relative',
    display: 'inline-flex',
    width: 44,
    height: 26,
    flexShrink: 0,
    alignItems: 'center',
    cursor: 'pointer',
  },
  hiddenInput: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
    margin: 0,
  },
  track: {
    position: 'relative',
    display: 'block',
    width: 44,
    height: 24,
    borderRadius: 12,
    transition: 'background-color 150ms ease',
    boxSizing: 'border-box',
  },
  thumb: {
    position: 'absolute',
    top: 2,
    left: 0,
    width: 20,
    height: 20,
    borderRadius: '50%',
    backgroundColor: '#0d0d0d',
    transition: 'transform 150ms ease',
    boxShadow: '0 1px 2px rgba(0,0,0,0.2)',
  },
};
