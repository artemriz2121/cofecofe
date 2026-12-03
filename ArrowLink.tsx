import type { AnchorHTMLAttributes, ReactNode } from 'react';

interface ArrowLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
}

export function ArrowLink({ children, className = '', ...props }: ArrowLinkProps) {
  return (
    <a className={`arrow-link ${className}`} {...props}>
      <span>{children}</span>
      <span className="arrow-link__arrow" aria-hidden="true">↗</span>
    </a>
  );
}
