import React from 'react';


interface ActionButtonProps {
  text: string;
  type: 'primary' | 'secondary';
  onClick: () => void;
  disabled?: boolean;
}

const ActionButton: React.FC<ActionButtonProps> = ({ 
  text, 
  type, 
  onClick, 
  disabled = false 
}) => {
  return (
    <button 
      className={`action-btn ${type}`}
      onClick={onClick}
      disabled={disabled}
      type="button"
    >
      {text}
    </button>
  );
};

export default ActionButton;