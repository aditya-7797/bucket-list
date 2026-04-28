interface PercentageChartProps {
  percentage: number;
  title?: string;
  color?: 'purple' | 'cyan' | 'green';
  size?: 'sm' | 'md' | 'lg';
}

export const PercentageChart: React.FC<PercentageChartProps> = ({
  percentage,
  title,
  color = 'purple',
  size = 'md',
}) => {
  const gradients: Record<string, string> = {
    purple: 'linear-gradient(90deg, #7c3aed, #8b5cf6)',
    cyan:   'linear-gradient(90deg, #0891b2, #06b6d4)',
    green:  'linear-gradient(90deg, #059669, #10b981)',
  };

  const glows: Record<string, string> = {
    purple: '0 0 12px rgba(124,58,237,0.5)',
    cyan:   '0 0 12px rgba(6,182,212,0.5)',
    green:  '0 0 12px rgba(16,185,129,0.5)',
  };

  const textColors: Record<string, string> = {
    purple: '#a78bfa',
    cyan:   '#22d3ee',
    green:  '#34d399',
  };

  const numSize = size === 'sm' ? 'text-2xl' : size === 'lg' ? 'text-5xl' : 'text-4xl';

  return (
    <div className="w-full">
      <div className="mb-3 flex items-baseline justify-between">
        {title && (
          <span style={{ color: 'var(--text-secondary)', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            {title}
          </span>
        )}
        <span className={`font-black tabular-nums ${numSize}`} style={{ color: textColors[color] }}>
          {percentage}%
        </span>
      </div>
      <div className="progress-bar-track">
        <div
          className="progress-bar-fill"
          style={{
            width: `${percentage}%`,
            background: gradients[color],
            boxShadow: glows[color],
          }}
        />
      </div>
    </div>
  );
};
