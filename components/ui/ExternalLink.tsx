interface ExternalLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  "aria-label"?: string;
}

export function ExternalLink({ children, ...rest }: ExternalLinkProps) {
  return <a target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;
}
