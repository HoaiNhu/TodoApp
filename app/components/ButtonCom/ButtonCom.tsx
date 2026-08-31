import React from "react";

type ButtonComProps = {
  onClick: () => void;
  children: React.ReactNode;
};

function ButtonCom({ onClick, children }: ButtonComProps) {
  return (
    <div>
      <button onClick={onClick}>{children}</button>
    </div>
  );
}

export default ButtonCom;
