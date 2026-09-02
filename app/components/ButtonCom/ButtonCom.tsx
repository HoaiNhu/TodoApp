import React from "react";

type ButtonComProps = {
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
};

function ButtonCom({ onClick, children, disabled }: ButtonComProps) {
  return (
    <div>
      <button onClick={onClick} disabled={disabled}>
        {children}
      </button>
    </div>
  );
}

export default ButtonCom;
