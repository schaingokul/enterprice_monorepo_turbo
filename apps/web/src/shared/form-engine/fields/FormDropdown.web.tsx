
import React, { useState } from 'react';
import { BaseFieldWrapper } from './BaseFieldWrapper.web';
import {
  FiChevronDown,
  FiX,
  FiCheck,
} from 'react-icons/fi';

interface DropdownOption {
  label: string;
  value: string | number;
}

interface FormDropdownProps {
  value?: string | number | (string | number)[];
  onChange: (value: string | number | (string | number)[]) => void;
  placeholder?: string;
  options?: DropdownOption[];
  multiple?: boolean;
  error?: string;
}

export const FormDropdown: React.FC<FormDropdownProps> = ({
  value,
  onChange,
  placeholder = 'Select option(s)',
  options = [],
  multiple = false,
  error,
}) => {
  const [modalVisible, setModalVisible] = useState(false);

  const selectedValues: (string | number)[] = multiple
  ? Array.isArray(value)
    ? value
    : value !== undefined && value !== null && value !== ''
      ? [value as string | number]
      : []
  : value !== undefined && value !== null && value !== ''
    ? [value as string | number]
    : [];

  const selectedOptions = options.filter((option) =>
    selectedValues.includes(option.value),
  );

  const handleSelectOption = (optionValue: string | number) => {
    if (multiple) {
      const nextValues = selectedValues.includes(optionValue)
        ? selectedValues.filter((item) => item !== optionValue)
        : [...selectedValues, optionValue];

      onChange(nextValues);
      return;
    } else {
      onChange(optionValue);
      setModalVisible(false);
    }
  };

  return (
    <BaseFieldWrapper error={error}>
      <div style={styles.wrapper}>
        <button
          type="button"
          style={styles.inputField}
          onClick={() => setModalVisible(true)}
          aria-haspopup="dialog"
          aria-expanded={modalVisible}
        >
          <div style={styles.selectedContainer}>
            {selectedOptions.length === 0 ? (
              <span style={styles.placeholderText}>{placeholder}</span>
            ) : multiple ? (
              <div style={styles.pillsRow}>
                {selectedOptions.map((option) => (
                  <span key={option.value} style={styles.pill}>
                    <span>{option.label}</span>
                   <button
                      type="button"
                      aria-label={`Remove ${option.label}`}
                      style={styles.removeIcon}
                      onClick={(event) => {
                        event.stopPropagation();
                        handleSelectOption(option.value);
                      }}
                    >
                      <FiX size={14} />
                    </button>
                  </span>
                ))}
              </div>
            ) : (
              <span style={styles.inputText}>
                {selectedOptions[0]?.label}
              </span>
            )}
          </div>

          <FiChevronDown aria-hidden="true" style={styles.chevron} />
        </button>

        {modalVisible && (
          <div
            style={styles.modalOverlay}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setModalVisible(false);
              }
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={placeholder}
              style={styles.modalContainer}
            >
              <div style={styles.modalHeader}>
                <h3 style={styles.modalTitle}>{placeholder}</h3>
                <button
                  type="button"
                  aria-label="Close options"
                  style={styles.closeButton}
                  onClick={() => setModalVisible(false)}
                >
                  ×
                </button>
              </div>

              <div style={styles.optionsList}>
                {options.map((option) => {
                  const isSelected = selectedValues.includes(option.value);

                  return (
                    <button
                      type="button"
                      key={option.value}
                      style={{
                        ...styles.optionItem,
                        ...(isSelected ? styles.selectedOptionItem : {}),
                      }}
                      onClick={() => handleSelectOption(option.value)}
                    >
                      <span
                        style={{
                          ...styles.optionText,
                          ...(isSelected ? styles.selectedOptionText : {}),
                        }}
                      >
                        {option.label}
                      </span>

                      <span
                        aria-hidden="true"
                        style={{
                          ...styles.checkboxOuter,
                          ...(isSelected ? styles.checkboxSelected : {}),
                        }}
                      >
                        {isSelected && <FiCheck size={14} aria-hidden="true" />}
                      </span>
                    </button>
                  );
                })}

                {options.length === 0 && (
                  <p style={styles.emptyText}>No options available</p>
                )}
              </div>

              {multiple && (
                <div style={styles.modalFooter}>
                  <button
                    type="button"
                    style={styles.doneButton}
                    onClick={() => setModalVisible(false)}
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </BaseFieldWrapper>
  );
};

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    width: '100%',
  },
  inputField: {
    width: '100%',
    minHeight: 48,
    border: 'none',
    borderBottom: '1px solid rgba(55, 49, 49, 0.2)',
    backgroundColor: 'transparent',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '8px 0',
    cursor: 'pointer',
    textAlign: 'left',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
    gap: 8,
  },
  selectedContainer: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginRight: 8,
  },
  inputText: {
    color: '#0d0d0d',
    fontSize: 16,
  },
  placeholderText: {
    color: '#0d0d0d',
    fontSize: 16,
  },
  pillsRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 6,
  },
  pill: {
    backgroundColor: 'rgba(81, 71, 71, 0.2)',
    padding: '4px 8px',
    borderRadius: 6,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    color: '#0d0d0d',
    fontSize: 12,
    fontWeight: 500,
  },
  removeIcon: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: 'none',
    background: 'transparent',
    color: '#3c8d35',
    cursor: 'pointer',
    padding: 0,
    marginLeft: 2,
  },
  chevron: {
    color: '#3c8d35',
    fontSize: 22,
    lineHeight: 1,
  },
  modalOverlay: {
    position: 'fixed',
    inset: 0,
    zIndex: 1000,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    boxSizing: 'border-box',
  },
  modalContainer: {
    width: '100%',
    maxWidth: 440,
    maxHeight: '60vh',
    overflow: 'auto',
    backgroundColor: '#fff',
    borderRadius: 12,
    border: '1px solid rgba(143, 68, 68, 0.2)',
    padding: '16px 12px',
    boxSizing: 'border-box',
    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.2)',
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    padding: '0 8px',
  },
  modalTitle: {
    color: '#0d0d0d',
    fontSize: 14,
    fontWeight: 600,
    textTransform: 'uppercase',
    margin: 0,
  },
  closeButton: {
    border: 'none',
    background: 'transparent',
    color: '#333',
    fontSize: 26,
    cursor: 'pointer',
    lineHeight: 1,
  },
  optionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  optionItem: {
    width: '100%',
    padding: '12px',
    border: 'none',
    borderRadius: 8,
    backgroundColor: 'transparent',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'pointer',
    textAlign: 'left',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
  },
  selectedOptionItem: {
    backgroundColor: 'rgba(101, 91, 91, 0.08)',
  },
  optionText: {
    color: '#0d0d0d',
    fontSize: 16,
  },
  selectedOptionText: {
    fontWeight: 600,
  },
  checkboxOuter: {
    width: 20,
    height: 20,
    borderRadius: 4,
    border: '1.5px solid #0d0d0d',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    boxSizing: 'border-box',
    fontSize: 14,
  },
  checkboxSelected: {
    backgroundColor: '#0d0d0d',
    color: '#84e879',
  },
  emptyText: {
    color: '#666',
    fontSize: 14,
    textAlign: 'center',
    padding: 12,
  },
  modalFooter: {
    display: 'flex',
    justifyContent: 'flex-end',
    paddingTop: 12,
  },
  doneButton: {
    backgroundColor: '#0d0d0d',
    color: '#fff',
    border: 'none',
    borderRadius: 6,
    padding: '9px 18px',
    cursor: 'pointer',
    fontSize: 14,
  },
};
