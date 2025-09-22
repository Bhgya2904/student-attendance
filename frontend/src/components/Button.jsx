import React from 'react';

function Button({ children, ...props }) {
  return (
    <button {...props} style={{ padding: '0.5rem 1rem', margin: '0.2rem', cursor: 'pointer' }}>
      {children}
    </button>
  );
}

export default Button;
