import { cn } from '@/lib/utils';

interface AvatarProps {
  initials: string;
  tint?: string;
  size?: number;
  className?: string;
}

export function Avatar({ initials, tint = '#129916', size = 40, className }: AvatarProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded-full font-display font-semibold text-white shrink-0',
        className
      )}
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${tint}, ${tint}aa)`,
        fontSize: size * 0.38
      }}
    >
      {initials}
    </span>
  );
}
