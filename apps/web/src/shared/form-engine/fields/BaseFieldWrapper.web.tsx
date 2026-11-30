
import React from 'react';

interface BaseFieldWrapperProps {
  error?: string;
  children: React.ReactNode;
}

export const BaseFieldWrapper: React.FC<BaseFieldWrapperProps> = ({
  error,
  children,
}) => {
  return (
    <div style={styles.inputContainer}>
      <div style={styles.contentWrapper}>
        {children}
      </div>

      {error ? (
        <div style={styles.errorText}>
          {error}
        </div>
      ) : null}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  inputContainer: {
    width: '100%',
    minHeight: 64,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    marginBottom: 10,
  },
  contentWrapper: {
    width: '100%',
  },
  errorText: {
    color: '#FF5252',
    fontSize: 11,
    marginTop: 2,
  },
};
