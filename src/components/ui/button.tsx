import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
};

export function Button({ children, className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`bg-pink-400 hover:bg-pink-700 text-white font-medium px-6 py-3 rounded-2xl transition-colors duration-200 hover:shadow-lg hover:shadow-pink-300/50 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}