import React from 'react';

function ToggleButton({ value, onChange }) {
  return (
    <button
      onClick={() => onChange(value === 'Present' ? 'Absent' : 'Present')}
      className={`px-3 py-1 rounded text-white ${
        value === 'Present' ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
      }`}
    >
      {value}
    </button>
  );
}

export default ToggleButton;
