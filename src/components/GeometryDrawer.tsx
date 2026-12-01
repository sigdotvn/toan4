import React, { useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { DrawnLine, GeometryDrawTask } from '../types/quiz';

interface GeometryDrawerProps {
  task: GeometryDrawTask;
  value: DrawnLine | null;
  disabled?: boolean;
  onChange: (line: DrawnLine | null) => void;
}

const GRID_STEP = 20;
const WIDTH = 320;
const HEIGHT = 220;

function snapToGrid(val: number): number {
  return Math.round(val / GRID_STEP) * GRID_STEP;
}

function extendLineToCanvas(x1: number, y1: number, x2: number, y2: number): DrawnLine {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len === 0) return { x1, y1, x2, y2 };
  const ux = dx / len;
  const uy = dy / len;
  return {
    x1: x1 - ux * 400,
    y1: y1 - uy * 400,
    x2: x1 + ux * 400,
    y2: y1 + uy * 400,
  };
}

export const GeometryDrawer: React.FC<GeometryDrawerProps> = ({
  task,
  value,
  disabled = false,
  onChange,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [firstPoint, setFirstPoint] = useState<{ x: number; y: number } | null>(null);
  const [hoverPoint, setHoverPoint] = useState<{ x: number; y: number } | null>(null);

  const getSvgCoords = (e: React.MouseEvent<SVGSVGElement>): { x: number; y: number } => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    const rawX = ((e.clientX - rect.left) / rect.width) * WIDTH;
    const rawY = ((e.clientY - rect.top) / rect.height) * HEIGHT;
    return {
      x: Math.max(0, Math.min(WIDTH, snapToGrid(rawX))),
      y: Math.max(0, Math.min(HEIGHT, snapToGrid(rawY))),
    };
  };

  const handleClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (disabled) return;
    const pt = getSvgCoords(e);

    if (!firstPoint) {
      setFirstPoint(pt);
    } else {
      if (pt.x === firstPoint.x && pt.y === firstPoint.y) {
        return;
      }
      onChange({ x1: firstPoint.x, y1: firstPoint.y, x2: pt.x, y2: pt.y });
      setFirstPoint(null);
      setHoverPoint(null);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (disabled || !firstPoint) return;
    setHoverPoint(getSvgCoords(e));
  };

  const handleReset = () => {
    setFirstPoint(null);
    setHoverPoint(null);
    onChange(null);
  };

  const extendedDrawn = value
    ? extendLineToCanvas(value.x1, value.y1, value.x2, value.y2)
    : null;

  const previewLine =
    firstPoint && hoverPoint && (firstPoint.x !== hoverPoint.x || firstPoint.y !== hoverPoint.y)
      ? extendLineToCanvas(firstPoint.x, firstPoint.y, hoverPoint.x, hoverPoint.y)
      : null;

  return (
    <div className="geometry-draw-card">
      <div className="geometry-draw-header">
        <span className="geometry-draw-label">{task.label}</span>
        {!disabled && (
          <button
            type="button"
            className="btn-ghost-sm"
            onClick={handleReset}
            title="Xóa để vẽ lại"
          >
            <RotateCcw size={14} /> Vẽ lại
          </button>
        )}
      </div>

      {!disabled && (
        <p className="geometry-draw-hint">
          {!firstPoint
            ? value
              ? 'Đã vẽ xong đường thẳng! Bạn có thể bấm "Vẽ lại" hoặc chọn 2 điểm mới để thay đổi.'
              : 'Bước 1: Nhấn chọn điểm thứ nhất trên lưới (nên chọn ngay tại điểm X).'
            : 'Bước 2: Di chuyển chuột và nhấn chọn điểm thứ hai để tạo đường thẳng.'}
        </p>
      )}

      <svg
        ref={svgRef}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className={`geometry-canvas ${disabled ? 'is-readonly' : ''}`}
        onClick={handleClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoverPoint(null)}
      >
        {/* Background Grid */}
        {Array.from({ length: WIDTH / GRID_STEP + 1 }).map((_, i) => (
          <line
            key={`gv${i}`}
            x1={i * GRID_STEP}
            y1={0}
            x2={i * GRID_STEP}
            y2={HEIGHT}
            stroke="#e2e8f0"
            strokeWidth="1"
          />
        ))}
        {Array.from({ length: HEIGHT / GRID_STEP + 1 }).map((_, i) => (
          <line
            key={`gh${i}`}
            x1={0}
            y1={i * GRID_STEP}
            x2={WIDTH}
            y2={i * GRID_STEP}
            stroke="#e2e8f0"
            strokeWidth="1"
          />
        ))}

        {/* Base Line AB or MN */}
        <line
          x1={task.baseLine.x1}
          y1={task.baseLine.y1}
          x2={task.baseLine.x2}
          y2={task.baseLine.y2}
          stroke="#1e293b"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <text
          x={task.baseLine.x1}
          y={task.baseLine.y1 + 20}
          textAnchor="middle"
          fontSize="14"
          fontWeight="700"
          fill="#0f172a"
        >
          {task.baseLine.labelA}
        </text>
        <text
          x={task.baseLine.x2}
          y={task.baseLine.y2 + 20}
          textAnchor="middle"
          fontSize="14"
          fontWeight="700"
          fill="#0f172a"
        >
          {task.baseLine.labelB}
        </text>

        {/* Preview Line while selecting 2nd point */}
        {previewLine && (
          <line
            x1={previewLine.x1}
            y1={previewLine.y1}
            x2={previewLine.x2}
            y2={previewLine.y2}
            stroke="#0ea5e9"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
        )}

        {/* Final Drawn Line */}
        {extendedDrawn && value && (
          <>
            <line
              x1={extendedDrawn.x1}
              y1={extendedDrawn.y1}
              x2={extendedDrawn.x2}
              y2={extendedDrawn.y2}
              stroke="#0284c7"
              strokeWidth="2.6"
            />
            <circle cx={value.x1} cy={value.y1} r="4" fill="#0284c7" />
            <circle cx={value.x2} cy={value.y2} r="4" fill="#0284c7" />
            <text
              x={value.x1 + 10}
              y={value.y1 - 8}
              fontSize="13"
              fontWeight="700"
              fill="#0369a1"
            >
              {task.drawnLineLabels[0]}
            </text>
            <text
              x={value.x2 + 10}
              y={value.y2 + 16}
              fontSize="13"
              fontWeight="700"
              fill="#0369a1"
            >
              {task.drawnLineLabels[1]}
            </text>
          </>
        )}

        {/* First selected point */}
        {firstPoint && (
          <circle cx={firstPoint.x} cy={firstPoint.y} r="5.5" fill="#0284c7" stroke="#fff" strokeWidth="2" />
        )}

        {/* Point X */}
        <circle cx={task.pointX.x} cy={task.pointX.y} r="4.5" fill="#dc2626" />
        <text
          x={task.pointX.x + 10}
          y={task.pointX.y - 8}
          fontSize="15"
          fontWeight="800"
          fill="#dc2626"
        >
          X
        </text>
      </svg>
    </div>
  );
};
