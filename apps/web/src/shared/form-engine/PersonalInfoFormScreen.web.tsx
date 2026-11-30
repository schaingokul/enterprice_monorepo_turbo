import React, { useState } from 'react';
import { DynamicFormEngine } from './DynamicFormEngine.web';
import { personalInfoSchema } from '@repo/form-engine/core';

export const PersonalInfoFormScreen: React.FC = () => {
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = (formData: Record<string, any>) => {
    console.log('Submitted Personal Info:', formData);
    setSuccessMessage('Personal information saved successfully!');
  };

  return (
    <main style={styles.container}>
      <div style={styles.scrollContent}>
        {successMessage && (
          <div role="status" style={styles.successMessage}>
            {successMessage}
          </div>
        )}

        <div style={styles.formContainer}>
          <DynamicFormEngine
            schema={personalInfoSchema}
            onSubmit={handleSubmit}
            submitButtonText="Save Information"
          />
        </div>
      </div>
    </main>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    width: '100%',
    minHeight: '100vh',
    backgroundColor: '#F3F6F9',
    boxSizing: 'border-box',
  },
  scrollContent: {
    width: '100%',
    minHeight: '100vh',
    padding: '24px',
    boxSizing: 'border-box',
  },
  formContainer: {
    width: '100%',
  },
  successMessage: {
    padding: '12px 16px',
    marginBottom: 16,
    borderRadius: 6,
    backgroundColor: '#E5F7E8',
    color: '#216E39',
    fontSize: 14,
  },
};

export default PersonalInfoFormScreen;