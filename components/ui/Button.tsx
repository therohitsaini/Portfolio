import { cn } from '@/lib/utils';

type Variant = 'primary' | 'text';

const variants: Record<Variant, string> = {
  // Terracotta is reserved for the primary action.
  primary:
    'group inline-flex min-h-[3.25rem] items-center justify-center gap-3 bg-terracotta px-7 text-[15px] font-medium text-charcoal transition-colors duration-300 hover:bg-charcoal hover:text-ivory active:scale-[0.98]',
  text: 'group inline-flex min-h-[3.25rem] items-center gap-2 text-[15px] font-medium',
};

export const buttonClasses = (variant: Variant = 'primary', className?: string) =>
  cn(variants[variant], className);

interface ButtonLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
}

/** Anchor styled as a button (primary) or as an underlined text action. */
export function ButtonLink({ variant = 'primary', className, children, ...props }: ButtonLinkProps) {
  return (
    <a className={buttonClasses(variant, className)} {...props}>
      {variant === 'text' ? <span className="link-line">{children}</span> : children}
    </a>
  );
}
