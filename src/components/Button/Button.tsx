// src/components/Button.tsx
import React from "react";

interface ButtonProps {
  isFavorite: boolean;
  onClick: () => void;
}

const Button: React.FC<ButtonProps> = ({ isFavorite, onClick }) => {
  return (
    <button 
      className={`btn ${isFavorite ? "btn-danger" : "btn-outline-secondary"}`} 
      onClick={onClick}
    >
      {isFavorite ? "♥" : "♡"}
    </button>
  );
};

export default Button;
