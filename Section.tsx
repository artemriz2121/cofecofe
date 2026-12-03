import type { HTMLAttributes, ReactNode } from 'react';
import { useReveal } from '../../hooks/useReveal';

interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  className?: string;
  reveal?: boolean;
}

export function Section({ children, className = '', reveal = true, ...props }: SectionProps) {
  const revealRef = useReveal<HTMLElement>();

  return (
    <section ref={reveal ? revealRef : undefined} className={`${reveal ? 'reveal' : ''} ${className}`} {...props}>
      {children}
    </section>
  );
}
