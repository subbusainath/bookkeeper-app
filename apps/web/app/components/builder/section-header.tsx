import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  title: string;
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({ title, action, className }: SectionHeaderProps) {
  return (
    <div className={cn('flex items-center justify-between', className)}>
      <h3 className="text-sm font-semibold text-brand-900">{title}</h3>
      {action}
    </div>
  );
}
