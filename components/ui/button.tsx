import * as React from "react";
type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "secondary" | "ghost";
  size?: "default" | "small";
};
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button({ className = "", variant = "default", size = "default", ...props }, ref) {
    const style = variant === "default" ? "button primary" : variant === "secondary" ? "button secondary" : "text-link";
    return <button ref={ref} className={`${style} ${size === "small" ? "small" : ""} ${className}`} {...props}/>;
  }
);
