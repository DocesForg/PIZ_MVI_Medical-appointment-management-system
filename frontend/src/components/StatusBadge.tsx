type Variant = 'success' | 'warning' | 'error' | 'info' | 'neutral';

const variantStyles: Record<Variant, string> = {
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  error: 'bg-red-50 text-red-700 border-red-200',
  info: 'bg-sky-50 text-sky-700 border-sky-200',
  neutral: 'bg-gray-50 text-gray-700 border-gray-200',
};

interface Props {
  label: string;
  variant: Variant;
}

export function StatusBadge({ label, variant }: Props) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${variantStyles[variant]}`}>
      {label}
    </span>
  );
}
