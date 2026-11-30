
import React from 'react';

interface FormHeaderProps {
  label?: string;
  subtitle?: string;
}

export const FormHeader: React.FC<FormHeaderProps> = ({
  label,
  subtitle,
}) => (
  <div style={styles.headerContainer}>
    <h2 style={styles.titleText}>{label}</h2>

    {subtitle ? (
      <p style={styles.subtitleText}>{subtitle}</p>
    ) : null}
  </div>
);

const styles: Record<string, React.CSSProperties> = {
  headerContainer: {
    marginTop: 15,
    marginBottom: 10,
  },
  titleText: {
    color: '#000',
    fontSize: 20,
    fontWeight: 600,
    margin: 0,
  },
  subtitleText: {
    color: '#0d0d0d',
    fontSize: 14,
    marginTop: 4,
    marginBottom: 0,
  },
};
