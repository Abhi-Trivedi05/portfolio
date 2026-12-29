// Coordinates are percentages of the hero. Keep the central copy clear.
const points = [
  [-3, 8], [8, 18, 4], [15, 14, 2], [24, -3], [19, 29, 6],
  [4, 37, 2], [9, 41, 5], [25, 38, 2], [31, 23, 3], [39, -2],
  [-2, 57], [13, 63, 6], [21, 54, 3], [27, 59, 2], [3, 81, 4],
  [17, 88, 2], [35, 75, 4], [6, 66, 2],
  [63, -3], [71, 19, 3], [83, 26, 6], [87, 12, 2], [96, 18, 5],
  [104, 5], [92, 30, 3], [104, 39], [81, 43, 4], [74, 39, 2],
  [97, 53, 6], [88, 62, 3], [86, 64, 5], [68, 72, 2], [75, 57, 3],
  [95, 81, 4], [103, 72], [81, 93, 2],
];
const paths = [
  'M-3 8L8 18 19 29 9 41 13 63 21 54 19 29 31 23 39 -2 M9 41L4 37 -2 57 M13 63L3 81 M63 -3L71 19 83 26 96 18 104 5 M83 26L81 43 97 53 86 64 75 57 68 72 M86 64L95 81 103 72',
  'M8 18L15 14 24 -3 19 29 25 38 21 54 27 59 35 75 17 88 13 63 6 66 -2 57 M4 37L8 18 M9 41L25 38 31 23 M71 19L87 12 96 18 92 30 83 26 74 39 81 43 92 30 104 39 M81 43L75 57 88 62 97 53 95 81 81 93 86 64 68 72',
  'M-3 8L15 14 19 29 4 37 M9 41L21 54 3 81 6 66 13 63 35 75 M87 12L83 26 104 39 97 53 74 39 71 19 M81 43L88 62 103 72 M75 57L95 81',
];

export default function Constellation({ subtle = false }) {
  const tone = subtle
    ? "text-primary opacity-[0.14] sm:opacity-[0.18]"
    : "text-white opacity-35 sm:opacity-45";
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${tone}`}
      style={{ maskImage: 'radial-gradient(ellipse 52% 35% at 50% 50%, transparent 47%, black 88%)' }}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="currentColor">
        {paths.map((d, i) => (
          <path key={d} d={d} vectorEffect="non-scaling-stroke" strokeWidth=".8" opacity={[.62, .32, .17][i]} />
        ))}
      </svg>
      <svg className="absolute inset-0 h-full w-full" fill="currentColor">
        {points.map(([x, y, r]) => r && (
          <circle key={x + '-' + y} cx={x + '%'} cy={y + '%'} r={r} />
        ))}
      </svg>
    </div>
  );
}
