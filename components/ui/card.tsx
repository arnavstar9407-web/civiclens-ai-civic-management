import * as React from "react";
export const Card = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  function Card({ className = "", ...props }, ref) {
    return <section ref={ref} className={`panel ${className}`} {...props}/>;
  }
);
