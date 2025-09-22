import React from 'react';

function Input({ label, ...props }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      {label && <label style={{ display: 'block', marginBottom: '0.3rem' }}>{label}</label>}
      <input {...props} style={{ padding: '0.5rem', width: '100%' }} />
    </div>
  );
}

export default Input;
