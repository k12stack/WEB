import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

// One button, four variants. Use buttonVariants() on links that should look like buttons.
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm border font-semibold transition-colors disabled:pointer-events-none disabled:opacity-45",
  {
    variants: {
      variant: {
        primary: "border-transparent bg-brand text-brand-on hover:bg-brand-hover",
        secondary: "border-line-strong bg-surface text-fg hover:bg-surface-subtle",
        ghost: "border-transparent bg-transparent text-fg hover:bg-surface-subtle",
        link: "border-transparent bg-transparent px-0 text-brand underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-11 px-[18px] text-[15px]",
        lg: "h-12 px-5 text-base",
        icon: "h-10 w-10 p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export function Button({ className, variant, size, type = "button", ...props }) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export default Button;
