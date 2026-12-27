import { useState } from 'react';
import type {
  DataTableStimulus,
  GroupedBarChartStimulus,
  LineChartStimulus,
  NumberedListStimulus,
  QuestionStimulus,
  ScatterPlotStimulus,
  TableEvaluationStimulus,
} from '../types/quiz';

interface StimulusRendererProps {
  stimulus: QuestionStimulus;
  tableSelections?: ('B' | 'S' | null)[];
  onTableToggle?: (rowIndex: number, value: 'B' | 'S') => void;
  disabled?: boolean;
}

export function StimulusRenderer({
  stimulus,
  tableSelections,
  onTableToggle,
  disabled = false,
}: StimulusRendererProps) {
  switch (stimulus.type) {
    case 'text':
      return (
        <div
          className="space-y-4 text-[16px] sm:text-[17px] leading-relaxed text-slate-800"
          lang={stimulus.lang ?? 'id'}
        >
          {stimulus.paragraphs.map((p, idx) => (
            <p key={idx} className="whitespace-pre-line">
              {p}
            </p>
          ))}
        </div>
      );
    case 'table-evaluation':
      return (
        <TableEvaluationView
          stimulus={stimulus}
          selections={tableSelections ?? stimulus.rows.map(() => null)}
          onToggle={onTableToggle}
          disabled={disabled}
        />
      );
    case 'numbered-list':
      return <NumberedListView stimulus={stimulus} />;
    case 'grouped-bar-chart':
      return <GroupedBarChartView stimulus={stimulus} />;
    case 'scatter-plot':
      return <ScatterPlotView stimulus={stimulus} />;
    case 'data-table':
      return <DataTableView stimulus={stimulus} />;
    case 'line-chart':
      return <LineChartView stimulus={stimulus} />;
  }
}

function TableEvaluationView({
  stimulus,
  selections,
  onToggle,
  disabled,
}: {
  stimulus: TableEvaluationStimulus;
  selections: ('B' | 'S' | null)[];
  onToggle?: (rowIndex: number, value: 'B' | 'S') => void;
  disabled?: boolean;
}) {
  return (
    <div className="space-y-4">
      <p className="text-[16px] sm:text-[17px] leading-relaxed text-slate-800">
        {stimulus.intro}
      </p>
      <div className="overflow-x-auto rounded-xl border border-slate-300 bg-white">
        <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
          <thead>
            <tr className="bg-navy-900 text-white">
              <th className="px-4 py-3 font-semibold border-r border-navy-700 w-[62%]">
                Pernyataan
              </th>
              <th className="px-3 py-3 font-semibold text-center border-r border-navy-700 w-[19%]">
                {stimulus.colTrueLabel}
              </th>
              <th className="px-3 py-3 font-semibold text-center w-[19%]">
                {stimulus.colFalseLabel}
              </th>
            </tr>
          </thead>
          <tbody>
            {stimulus.rows.map((rowText, idx) => {
              const current = selections[idx] ?? null;
              return (
                <tr
                  key={idx}
                  className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/80'}
                >
                  <td className="px-4 py-3 text-slate-800 border-t border-r border-slate-200 leading-snug">
                    <span className="font-mono text-xs text-slate-500 mr-2 tabular-nums">
                      {idx + 1}.
                    </span>
                    {rowText}
                  </td>
                  <td className="px-2 py-2.5 text-center border-t border-r border-slate-200 align-middle">
                    <button
                      type="button"
                      disabled={disabled || !onToggle}
                      onClick={() => onToggle?.(idx, 'B')}
                      aria-label={`Pernyataan ${idx + 1}: Memperlemah`}
                      aria-pressed={current === 'B'}
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-600 ${
                        current === 'B'
                          ? 'bg-electric-600 border-electric-600 text-white shadow-sm'
                          : 'bg-white border-slate-300 text-slate-600 hover:border-electric-500 hover:text-electric-600'
                      } ${disabled ? 'cursor-default opacity-85' : 'cursor-pointer'}`}
                    >
                      B
                    </button>
                  </td>
                  <td className="px-2 py-2.5 text-center border-t border-slate-200 align-middle">
                    <button
                      type="button"
                      disabled={disabled || !onToggle}
                      onClick={() => onToggle?.(idx, 'S')}
                      aria-label={`Pernyataan ${idx + 1}: Tidak Memperlemah`}
                      aria-pressed={current === 'S'}
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 ${
                        current === 'S'
                          ? 'bg-navy-900 border-navy-900 text-white shadow-sm'
                          : 'bg-white border-slate-300 text-slate-600 hover:border-navy-700 hover:text-navy-900'
                      } ${disabled ? 'cursor-default opacity-85' : 'cursor-pointer'}`}
                    >
                      S
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-500">
        Klik kolom B/S pada tabel atau pilih langsung opsi (A)–(E) di kotak soal. Keduanya terhubung otomatis.
      </p>
    </div>
  );
}

function NumberedListView({ stimulus }: { stimulus: NumberedListStimulus }) {
  return (
    <div className="space-y-4">
      <p className="text-[16px] sm:text-[17px] leading-relaxed text-slate-800">
        {stimulus.intro}
      </p>
      <ol className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5">
        {stimulus.items.map((item, idx) => (
          <li
            key={idx}
            className="flex items-start gap-3 text-[15px] sm:text-[16px] leading-relaxed text-slate-800"
          >
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-navy-900 font-mono text-xs font-semibold text-white tabular-nums">
              {idx + 1}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function GroupedBarChartView({
  stimulus,
}: {
  stimulus: GroupedBarChartStimulus;
}) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const width = 620;
  const height = 300;
  const pad = { top: 28, right: 24, bottom: 52, left: 60 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const yTicks: number[] = [];
  for (let v = 0; v <= stimulus.yMax; v += stimulus.yStep) {
    yTicks.push(v);
  }

  const groupW = plotW / stimulus.categories.length;
  const barW = Math.min(28, (groupW * 0.66) / stimulus.series.length);
  const innerGap = 6;
  const totalBarsW =
    stimulus.series.length * barW + (stimulus.series.length - 1) * innerGap;

  return (
    <div className="space-y-4">
      <p className="text-[16px] sm:text-[17px] leading-relaxed text-slate-800">
        {stimulus.intro}
      </p>
      <figure className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-5">
        <figcaption className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-semibold text-navy-900">
            {stimulus.title}
          </span>
          <div className="flex items-center gap-4 text-xs text-slate-600">
            {stimulus.series.map((s) => (
              <span key={s.label} className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-xs"
                  style={{ backgroundColor: s.color }}
                />
                {s.label}
              </span>
            ))}
          </div>
        </figcaption>
        <div className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto max-w-[660px] mx-auto block"
            role="img"
            aria-label={stimulus.title}
          >
            {yTicks.map((tick) => {
              const y = pad.top + plotH - (tick / stimulus.yMax) * plotH;
              return (
                <g key={tick}>
                  <line
                    x1={pad.left}
                    y1={y}
                    x2={width - pad.right}
                    y2={y}
                    stroke="#e2e8f0"
                    strokeDasharray={tick === 0 ? undefined : '4 3'}
                  />
                  <text
                    x={pad.left - 10}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-slate-500 text-[11px] font-mono"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {/* Axes */}
            <line
              x1={pad.left}
              y1={pad.top}
              x2={pad.left}
              y2={pad.top + plotH}
              stroke="#64748b"
              strokeWidth="1.2"
            />
            <line
              x1={pad.left}
              y1={pad.top + plotH}
              x2={width - pad.right}
              y2={pad.top + plotH}
              stroke="#64748b"
              strokeWidth="1.2"
            />

            {/* Bars */}
            {stimulus.categories.map((cat, catIdx) => {
              const groupX = pad.left + catIdx * groupW;
              const startX = groupX + (groupW - totalBarsW) / 2;
              const isHovered = hoverIdx === catIdx;
              return (
                <g
                  key={cat}
                  onMouseEnter={() => setHoverIdx(catIdx)}
                  onMouseLeave={() => setHoverIdx(null)}
                  className="cursor-pointer"
                >
                  <rect
                    x={groupX + 4}
                    y={pad.top}
                    width={groupW - 8}
                    height={plotH}
                    rx={6}
                    fill={isHovered ? 'rgba(14,165,233,0.08)' : 'transparent'}
                  />
                  {stimulus.series.map((s, sIdx) => {
                    const val = s.values[catIdx] ?? 0;
                    const h = (val / stimulus.yMax) * plotH;
                    const x = startX + sIdx * (barW + innerGap);
                    const y = pad.top + plotH - h;
                    return (
                      <g key={s.label}>
                        <rect
                          x={x}
                          y={y}
                          width={barW}
                          height={h}
                          rx={4}
                          fill={s.color}
                        />
                        <text
                          x={x + barW / 2}
                          y={y - 5}
                          textAnchor="middle"
                          className="fill-navy-900 text-[10px] font-mono font-semibold"
                        >
                          {val}
                        </text>
                      </g>
                    );
                  })}
                  <text
                    x={groupX + groupW / 2}
                    y={pad.top + plotH + 18}
                    textAnchor="middle"
                    className="fill-slate-700 text-[12px] font-medium"
                  >
                    Tahun {cat}
                  </text>
                </g>
              );
            })}

            {/* Axis Labels */}
            <text
              x={pad.left + plotW / 2}
              y={height - 10}
              textAnchor="middle"
              className="fill-slate-600 text-[12px] font-semibold"
            >
              {stimulus.xLabel}
            </text>
            <text
              x={16}
              y={pad.top + plotH / 2}
              textAnchor="middle"
              transform={`rotate(-90 16 ${pad.top + plotH / 2})`}
              className="fill-slate-600 text-[12px] font-semibold"
            >
              {stimulus.yLabel}
            </text>
          </svg>
        </div>
        {hoverIdx !== null && (
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-navy-900 tabular-nums">
            <span className="font-semibold">
              Tahun ke-{stimulus.categories[hoverIdx]}:
            </span>
            {stimulus.series.map((s) => (
              <span key={s.label}>
                {s.label} = {s.values[hoverIdx]}
                {stimulus.unitSuffix ?? ''}
              </span>
            ))}
          </div>
        )}
      </figure>
    </div>
  );
}

function ScatterPlotView({ stimulus }: { stimulus: ScatterPlotStimulus }) {
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);

  const width = 620;
  const height = 310;
  const pad = { top: 28, right: 32, bottom: 52, left: 64 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const xTicks: number[] = [];
  for (let x = 0; x <= stimulus.xMax; x += stimulus.xStep) xTicks.push(x);
  const yTicks: number[] = [];
  for (let y = 0; y <= stimulus.yMax; y += stimulus.yStep) yTicks.push(y);

  const toX = (val: number) => pad.left + (val / stimulus.xMax) * plotW;
  const toY = (val: number) => pad.top + plotH - (val / stimulus.yMax) * plotH;

  const activePoint = stimulus.points.find((p) => p.label === selectedLabel);

  return (
    <div className="space-y-4">
      <p className="text-[16px] sm:text-[17px] leading-relaxed text-slate-800">
        {stimulus.intro}
      </p>
      <figure className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-5">
        <figcaption className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-semibold text-navy-900">
            {stimulus.title}
          </span>
          <span className="text-xs text-slate-500">
            Arahkan kursor atau klik titik untuk membaca koordinat
          </span>
        </figcaption>
        <div className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto max-w-[660px] mx-auto block"
            role="img"
            aria-label={stimulus.title}
          >
            {/* Grid */}
            {yTicks.map((tick) => {
              const y = toY(tick);
              return (
                <g key={`y-${tick}`}>
                  <line
                    x1={pad.left}
                    y1={y}
                    x2={width - pad.right}
                    y2={y}
                    stroke="#e2e8f0"
                    strokeDasharray="4 3"
                  />
                  <text
                    x={pad.left - 10}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-slate-500 text-[11px] font-mono"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}
            {xTicks.map((tick) => {
              const x = toX(tick);
              return (
                <g key={`x-${tick}`}>
                  <line
                    x1={x}
                    y1={pad.top}
                    x2={x}
                    y2={pad.top + plotH}
                    stroke="#e2e8f0"
                    strokeDasharray="4 3"
                  />
                  <text
                    x={x}
                    y={pad.top + plotH + 18}
                    textAnchor="middle"
                    className="fill-slate-500 text-[11px] font-mono"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {/* Axes */}
            <line
              x1={pad.left}
              y1={pad.top}
              x2={pad.left}
              y2={pad.top + plotH}
              stroke="#64748b"
              strokeWidth="1.2"
            />
            <line
              x1={pad.left}
              y1={pad.top + plotH}
              x2={width - pad.right}
              y2={pad.top + plotH}
              stroke="#64748b"
              strokeWidth="1.2"
            />

            {/* Projection guide for active point */}
            {activePoint && (
              <g>
                <line
                  x1={pad.left}
                  y1={toY(activePoint.y)}
                  x2={toX(activePoint.x)}
                  y2={toY(activePoint.y)}
                  stroke={activePoint.color}
                  strokeDasharray="4 3"
                  strokeWidth="1.4"
                />
                <line
                  x1={toX(activePoint.x)}
                  y1={toY(activePoint.y)}
                  x2={toX(activePoint.x)}
                  y2={pad.top + plotH}
                  stroke={activePoint.color}
                  strokeDasharray="4 3"
                  strokeWidth="1.4"
                />
              </g>
            )}

            {/* Data Points */}
            {stimulus.points.map((pt) => {
              const cx = toX(pt.x);
              const cy = toY(pt.y);
              const isSelected = selectedLabel === pt.label;
              return (
                <g
                  key={pt.label}
                  onMouseEnter={() => setSelectedLabel(pt.label)}
                  onMouseLeave={() => setSelectedLabel(null)}
                  onClick={() =>
                    setSelectedLabel(isSelected ? null : pt.label)
                  }
                  className="cursor-pointer"
                >
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 10 : 7}
                    fill={pt.color}
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <text
                    x={cx + 12}
                    y={cy + 4}
                    className="fill-navy-900 text-[12px] font-bold font-mono"
                  >
                    {pt.label} ({pt.x}, {pt.y})
                  </text>
                </g>
              );
            })}

            {/* Axis Labels */}
            <text
              x={pad.left + plotW / 2}
              y={height - 10}
              textAnchor="middle"
              className="fill-slate-600 text-[12px] font-semibold"
            >
              {stimulus.xLabel}
            </text>
            <text
              x={16}
              y={pad.top + plotH / 2}
              textAnchor="middle"
              transform={`rotate(-90 16 ${pad.top + plotH / 2})`}
              className="fill-slate-600 text-[12px] font-semibold"
            >
              {stimulus.yLabel}
            </text>
          </svg>
        </div>
      </figure>
    </div>
  );
}

function DataTableView({ stimulus }: { stimulus: DataTableStimulus }) {
  return (
    <div className="space-y-4">
      <p className="text-[16px] sm:text-[17px] leading-relaxed text-slate-800">
        {stimulus.intro}
      </p>
      <div className="space-y-2">
        <div className="text-sm font-semibold text-navy-900">
          {stimulus.title}
        </div>
        <div className="overflow-x-auto rounded-xl border border-slate-300 bg-white">
          <table className="w-full min-w-[440px] border-collapse text-left text-[15px]">
            <thead>
              <tr className="bg-navy-900 text-white">
                <th className="px-4 py-3 font-semibold border-r border-navy-700">
                  {stimulus.rowHeader}
                </th>
                {stimulus.columns.map((col, idx) => (
                  <th
                    key={col}
                    className={`px-4 py-3 text-right font-semibold tabular-nums ${
                      idx < stimulus.columns.length - 1
                        ? 'border-r border-navy-700'
                        : ''
                    }`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {stimulus.rows.map((row, rIdx) => (
                <tr
                  key={row.label}
                  className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}
                >
                  <td className="px-4 py-3 font-semibold text-navy-900 border-t border-r border-slate-200">
                    {row.label}
                  </td>
                  {row.values.map((val, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-3 text-right font-mono text-slate-800 tabular-nums border-t border-slate-200 ${
                        cIdx < row.values.length - 1
                          ? 'border-r border-slate-200'
                          : ''
                      }`}
                    >
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {stimulus.unit && (
          <p className="text-xs text-slate-500">Satuan: {stimulus.unit}</p>
        )}
      </div>
    </div>
  );
}

function LineChartView({ stimulus }: { stimulus: LineChartStimulus }) {
  const [activeDay, setActiveDay] = useState<number | null>(null);

  const width = 620;
  const height = 310;
  const pad = { top: 28, right: 28, bottom: 52, left: 56 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const yTicks: number[] = [];
  for (let v = 0; v <= stimulus.yMax; v += stimulus.yStep) yTicks.push(v);

  const stepX = plotW / Math.max(1, stimulus.categories.length - 1);
  const toX = (idx: number) => pad.left + idx * stepX;
  const toY = (val: number) => pad.top + plotH - (val / stimulus.yMax) * plotH;

  return (
    <div className="space-y-4">
      <p className="text-[16px] sm:text-[17px] leading-relaxed text-slate-800">
        {stimulus.intro}
      </p>
      <figure className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-5">
        <figcaption className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-semibold text-navy-900">
            {stimulus.title}
          </span>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
            {stimulus.series.map((s) => (
              <span key={s.label} className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: s.color }}
                />
                {s.label}
              </span>
            ))}
          </div>
        </figcaption>
        <div className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto max-w-[660px] mx-auto block"
            role="img"
            aria-label={stimulus.title}
          >
            {/* Horizontal grid */}
            {yTicks.map((tick) => {
              const y = toY(tick);
              return (
                <g key={tick}>
                  <line
                    x1={pad.left}
                    y1={y}
                    x2={width - pad.right}
                    y2={y}
                    stroke="#e2e8f0"
                    strokeDasharray={tick === 0 ? undefined : '4 3'}
                  />
                  <text
                    x={pad.left - 10}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-slate-500 text-[11px] font-mono"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {/* Axes */}
            <line
              x1={pad.left}
              y1={pad.top}
              x2={pad.left}
              y2={pad.top + plotH}
              stroke="#64748b"
              strokeWidth="1.2"
            />
            <line
              x1={pad.left}
              y1={pad.top + plotH}
              x2={width - pad.right}
              y2={pad.top + plotH}
              stroke="#64748b"
              strokeWidth="1.2"
            />

            {/* Vertical highlight band */}
            {activeDay !== null && (
              <line
                x1={toX(activeDay)}
                y1={pad.top}
                x2={toX(activeDay)}
                y2={pad.top + plotH}
                stroke="#0ea5e9"
                strokeWidth="2"
                strokeOpacity="0.35"
              />
            )}

            {/* Lines */}
            {stimulus.series.map((s) => {
              const pts = s.values
                .map((v, i) => `${toX(i)},${toY(v)}`)
                .join(' ');
              return (
                <g key={s.label}>
                  <polyline
                    points={pts}
                    fill="none"
                    stroke={s.color}
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                  {s.values.map((v, i) => (
                    <g key={i}>
                      <circle
                        cx={toX(i)}
                        cy={toY(v)}
                        r={activeDay === i ? 6 : 4.5}
                        fill="#ffffff"
                        stroke={s.color}
                        strokeWidth="2.5"
                      />
                    </g>
                  ))}
                </g>
              );
            })}

            {/* X Labels and hover hitboxes */}
            {stimulus.categories.map((cat, idx) => (
              <g
                key={cat}
                onMouseEnter={() => setActiveDay(idx)}
                onMouseLeave={() => setActiveDay(null)}
                onClick={() => setActiveDay(activeDay === idx ? null : idx)}
                className="cursor-pointer"
              >
                <rect
                  x={toX(idx) - stepX / 2}
                  y={pad.top}
                  width={stepX}
                  height={plotH + 28}
                  fill="transparent"
                />
                <text
                  x={toX(idx)}
                  y={pad.top + plotH + 20}
                  textAnchor="middle"
                  className={`text-[12px] font-medium ${
                    activeDay === idx ? 'fill-electric-600 font-bold' : 'fill-slate-700'
                  }`}
                >
                  {cat}
                </text>
              </g>
            ))}

            <text
              x={pad.left + plotW / 2}
              y={height - 10}
              textAnchor="middle"
              className="fill-slate-600 text-[12px] font-semibold"
            >
              {stimulus.xLabel}
            </text>
            <text
              x={16}
              y={pad.top + plotH / 2}
              textAnchor="middle"
              transform={`rotate(-90 16 ${pad.top + plotH / 2})`}
              className="fill-slate-600 text-[12px] font-semibold"
            >
              {stimulus.yLabel}
            </text>
          </svg>
        </div>

        {/* Clean compact data summary table under line chart for precise mobile reading */}
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[380px] border-collapse text-xs font-mono tabular-nums text-slate-700">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-1.5 pr-3 text-left font-sans font-medium">Model</th>
                {stimulus.categories.map((cat, idx) => (
                  <th
                    key={cat}
                    className={`py-1.5 px-2 text-right font-sans ${
                      activeDay === idx ? 'text-electric-600 font-bold' : 'font-medium'
                    }`}
                  >
                    {cat}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {stimulus.series.map((s) => (
                <tr key={s.label} className="border-b border-slate-100 last:border-b-0">
                  <td className="py-1.5 pr-3 font-sans font-medium text-navy-900 whitespace-nowrap">
                    <span
                      className="mr-1.5 inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: s.color }}
                    />
                    {s.label}
                  </td>
                  {s.values.map((v, i) => (
                    <td
                      key={i}
                      className={`py-1.5 px-2 text-right ${
                        activeDay === i ? 'font-bold text-navy-900 bg-sky-50' : ''
                      }`}
                    >
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </figure>
    </div>
  );
}
