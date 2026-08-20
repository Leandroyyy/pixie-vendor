import { useMemo } from "react";
import { buildQrMatrix } from "../../lib/qr";

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface QrCodeSvgProps {
  seed: string;
  size?: number;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function QrCodeSvg({ seed, size = 220 }: QrCodeSvgProps) {
  const n = 21;
  const grid = useMemo(() => buildQrMatrix(seed, n), [seed]);
  const cell = size / n;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="rounded-lg"
    >
      <rect width={size} height={size} fill="white" />
      {grid.map((row, r) =>
        row.map((on, c) =>
          on ? (
            <rect
              key={`${r}-${c}`}
              x={c * cell}
              y={r * cell}
              width={cell}
              height={cell}
              fill="#064e3b"
            />
          ) : null,
        ),
      )}
    </svg>
  );
}
