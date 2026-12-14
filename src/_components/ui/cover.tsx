import type { ReactNode } from "react";

interface ICover {
  children?: ReactNode;
  className?: string;
}

const Cover = ({ children, className = "" }: ICover) => {
  return <div className={`relative mx-auto w-full max-w-190 ${className}`}>{children}</div>;
};

export default Cover;
