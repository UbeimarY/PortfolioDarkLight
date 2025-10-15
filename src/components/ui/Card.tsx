
import { ReactNode } from 'react';

export default function Card({
  className = '',
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <section className={`ui-card ${className}`}>{children}</section>;
}