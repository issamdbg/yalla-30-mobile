import { useState } from 'react';

const issues = [
  { label: 'Transport problems', value: 18, color: '#3b82f6' },
  { label: 'Accommodation (Hotels)', value: 15, color: '#f97316' },
  { label: 'Ticket issues', value: 14, color: '#22c55e' },
  { label: 'Lack of information', value: 13, color: '#ef4444' },
  { label: 'Security & crowd control', value: 11, color: '#a855f7' },
  { label: 'Internet & connectivity', value: 10, color: '#6b7280' },
  { label: 'Food & services', value: 10, color: '#8b5cf6' },
  { label: 'Stadium infrastructure', value: 9, color: '#78716c' },
];

function polarToCart(cx: number, cy: number, r: number, angle: number) {
  const rad = (angle - 90) * (Math.PI / 180);
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function buildPath(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCart(cx, cy, r, endAngle);
  const end = polarToCart(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
}

export function TouristInsightsChart() {
  const [hovered, setHovered] = useState<number | null>(null);

  const cx = 160;
  const cy = 160;
  const r = 130;
  const innerR = 58;

  let cumulative = 0;

  const slices = issues.map((issue, i) => {
    const startAngle = cumulative * 3.6;
    cumulative += issue.value;
    const endAngle = cumulative * 3.6;
    const midAngle = ((startAngle + endAngle) / 2 - 90) * (Math.PI / 180);
    const labelR = r * 0.72;
    const labelX = cx + labelR * Math.cos(midAngle);
    const labelY = cy + labelR * Math.sin(midAngle);
    return { ...issue, startAngle, endAngle, labelX, labelY, index: i };
  });

  const hoveredIssue = hovered !== null ? issues[hovered] : null;

  return (
    <section
      className="pt-12 pb-28 px-4 overflow-hidden relative"
      style={{ background: '#0E1117' }}
    >

      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'rgba(255,255,255,0.05)' }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'rgba(255,255,255,0.05)' }}
      />

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <div className="section-label justify-center mb-6">
            AFCON 2025 Insights
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Challenges Facing{' '}
            <span style={{ color: '#C1272D' }}>Tourists</span>
          </h2>
          <p
            className="max-w-xl mx-auto text-base leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.4)', fontFamily: "'Inter', sans-serif" }}
          >
            Based on real data from AFCON 2025 visitors — so we can make Morocco 2030 the perfect experience.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">

          <div className="relative flex-shrink-0">
            <svg width="320" height="320" viewBox="0 0 320 320" className="drop-shadow-2xl">
              {slices.map((slice) => {
                const outerR = hovered === slice.index ? r + 10 : r;
                const path = buildPath(cx, cy, outerR, slice.startAngle, slice.endAngle);
                return (
                  <g
                    key={slice.index}
                    onMouseEnter={() => setHovered(slice.index)}
                    onMouseLeave={() => setHovered(null)}
                    style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
                  >
                    <path
                      d={path}
                      fill={slice.color}
                      opacity={hovered === null || hovered === slice.index ? 1 : 0.4}
                      style={{ transition: 'all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
                      stroke="#0E1117"
                      strokeWidth="2.5"
                    />
                    <text
                      x={slice.labelX}
                      y={slice.labelY}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="white"
                      fontSize="11"
                      fontWeight="900"
                      style={{ pointerEvents: 'none', fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {slice.value}%
                    </text>
                  </g>
                );
              })}

              <circle cx={cx} cy={cy} r={innerR} fill="#0E1117" />

              <text
                x={cx}
                y={cy - 12}
                textAnchor="middle"
                fill={hoveredIssue ? hoveredIssue.color : 'rgba(255,255,255,0.25)'}
                fontSize="16"
                fontWeight="800"
                className="select-none"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {hoveredIssue ? `${hoveredIssue.value}%` : 'HOVER'}
              </text>
              <text
                x={cx}
                y={cy + 8}
                textAnchor="middle"
                fill="rgba(255,255,255,0.2)"
                fontSize="8"
                fontWeight="700"
                className="select-none"
                style={{ fontFamily: "'Inter', sans-serif", letterSpacing: '0.15em' }}
              >
                {hoveredIssue ? '' : 'TO EXPLORE'}
              </text>
              <foreignObject
                x={cx - 40}
                y={cy + 4}
                width="80"
                height="40"
                style={{ display: hoveredIssue ? 'block' : 'none' }}
              >
                <div
                  style={{
                    fontSize: '8px',
                    fontWeight: 800,
                    textAlign: 'center',
                    lineHeight: '1.4',
                    color: 'rgba(255,255,255,0.5)',
                    wordBreak: 'break-word',
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {hoveredIssue?.label}
                </div>
              </foreignObject>
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg">
            {slices.map((slice) => (
              <div
                key={slice.index}
                onMouseEnter={() => setHovered(slice.index)}
                onMouseLeave={() => setHovered(null)}
                className="flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all duration-200"
                style={{
                  background: hovered === slice.index ? `${slice.color}12` : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${hovered === slice.index ? slice.color + '40' : 'rgba(255,255,255,0.06)'}`,
                  borderLeft: `3px solid ${slice.color}`,
                  transform: hovered === slice.index ? 'scale(1.01)' : 'scale(1)',
                }}
              >
                <div className="min-w-0 flex-1">
                  <p
                    className="text-sm font-bold text-white leading-tight truncate mb-1.5"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {slice.label}
                  </p>
                  <div className="flex items-center gap-2">
                    <div
                      className="flex-1 h-1 rounded-full overflow-hidden"
                      style={{ background: 'rgba(255,255,255,0.06)' }}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${slice.value * 5.5}%`, background: slice.color }}
                      />
                    </div>
                    <span
                      className="text-xs font-bold tabular-nums flex-shrink-0"
                      style={{ color: slice.color, fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {slice.value}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p
          className="text-center text-[11px] mt-14 uppercase tracking-widest"
          style={{ color: 'rgba(255,255,255,0.2)', fontFamily: "'Inter', sans-serif" }}
        >
          Source: AFCON 2025 Tourist Satisfaction Survey · Yalla 30 Research
        </p>
      </div>
    </section>
  );
}
