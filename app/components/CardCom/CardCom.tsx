import React from "react";

type CardComProps = {
  children: React.ReactNode;
};

function CardCom({ children }: CardComProps) {
  return <div>{children}</div>;
}

export default CardCom;
