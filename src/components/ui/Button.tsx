import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background',
  {
    variants: {
      variant: {
        default: 'bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-300',
        destructive: 'bg-red-500 text-white hover:bg-red-600 shadow-sm hover:shadow-red-500/30',
        outline: 'border-2 border-input bg-transparent hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'hover:bg-gray-100 hover:text-[var(--color-primary)] transition-colors',
        link: 'underline-offset-4 hover:underline text-primary',
        accent: 'bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-hover)] text-white hover:shadow-lg hover:shadow-orange-500/30 hover:-translate-y-0.5 transition-all duration-300',
      },
      size: {
        default: 'h-11 py-2 px-6 rounded-full',
        sm: 'h-9 px-4 rounded-full text-xs',
        lg: 'h-14 px-10 rounded-full text-lg',
        icon: 'h-10 w-10 rounded-full',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
