import { Button } from "./button";
import { NavLink } from "react-router";

type CardProps = {
  title: string;
  description: string;
  buttonLabel: string;
  to: string;
};

export function Card({ title, description, buttonLabel, to }: CardProps) {
  return (
    <div className="border border-pink-200 rounded-lg p-4 sm:p-6 bg-pink-50 hover:bg-pink-100 transition-colors w-full max-w-md sm:max-w-lg mx-auto">
      <h1 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-8 text-pink-900">{title}</h1>
      <p className="text-sm sm:text-base text-pink-700 mb-4 whitespace-pre-line">{description}</p>
      <NavLink to={to}>
        <Button>{buttonLabel}</Button>
      </NavLink>
    </div>
  );
}