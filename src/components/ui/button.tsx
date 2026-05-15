import React, { ButtonHTMLAttributes, forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", size = "md", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    const baseStyles = "inline-flex items-center justify-center rounded-full font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green disabled:opacity-50 disabled:pointer-events-none";
    
    const variants = {
      primary: "bg-brand-green text-white hover:bg-[#005c3c]",
      secondary: "bg-transparent text-brand-dark border border-brand-dark hover:bg-gray-100",
      outline: "bg-transparent text-brand-green border border-brand-green hover:bg-[#f2f8f5]",
      ghost: "bg-transparent text-brand-dark hover:bg-gray-100",
    };

    const sizes = {
      sm: "h-8 px-4 text-sm",
      md: "h-10 px-5 text-base",
      lg: "h-12 px-6 text-lg",
    };

    const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

    return <Comp className={classes} ref={ref} {...props} />;
  }
);

Button.displayName = "Button";

export { Button };
