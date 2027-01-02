// Pictures for page headers. Drawn for this site, in its own colors.

// A small clinic linked to a town hospital across the hills. Decorative.
export function RuralScene() {
  const tree = (x: number, y: number, s: number, fill: string) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0v-14" stroke="#28414E" strokeWidth={3} strokeLinecap="round" />
      <ellipse cx={0} cy={-26} rx={11} ry={16} fill={fill} />
    </g>
  );
  return (
    <svg
      viewBox="0 0 440 270"
      aria-hidden="true"
      focusable="false"
      className="block h-auto w-full rounded-2xl"
    >
      <rect width={440} height={270} fill="#CFEDED" />
      <circle cx={352} cy={58} r={24} fill="#FBF6EA" />
      <path d="M0 150c60-46 116-50 176-20s110 20 150-8 80-24 114-10v158H0z" fill="#9BDADA" />
      {/* Town hospital */}
      <g transform="translate(330 84)">
        <rect width={62} height={56} rx={3} fill="#fff" />
        <rect x={20} y={-16} width={22} height={18} rx={2} fill="#0A6968" />
        <path d="M31-12v10M26-7h10" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
        {[10, 26, 42].map((x) =>
          [10, 26].map((y) => (
            <rect key={`${x}${y}`} x={x} y={y} width={10} height={9} rx={1.5} fill="#5FC2C1" />
          )),
        )}
        <rect x={25} y={42} width={12} height={14} fill="#28414E" />
      </g>
      <path d="M0 196c70-44 150-40 214-14s150 20 226-16v104H0z" fill="#2FA5A4" />
      <path d="M0 236c90-28 170-22 250-6s140 6 190-8v48H0z" fill="#0A6968" />
      <path
        d="M150 270c8-30 60-34 92-52s30-34 74-44l8 2c-34 14-34 32-60 50s-70 20-72 44z"
        fill="#CFEDED"
      />
      {/* The link between them */}
      <path
        d="M136 128C176 52 276 34 344 62"
        fill="none"
        stroke="#0B1F2A"
        strokeWidth={2.5}
        strokeDasharray="1 8"
        strokeLinecap="round"
      />
      <circle cx={136} cy={130} r={6} fill="#F26C5A" stroke="#fff" strokeWidth={2.5} />
      <circle cx={347} cy={63} r={6} fill="#F26C5A" stroke="#fff" strokeWidth={2.5} />
      {/* Clinic */}
      <g transform="translate(74 148)">
        <path d="M-10 26 62-8l72 34z" fill="#28414E" />
        <rect y={24} width={124} height={54} fill="#fff" />
        <circle cx={62} cy={14} r={10} fill="#fff" />
        <path d="M62 9v10M57 14h10" stroke="#0A6968" strokeWidth={3} strokeLinecap="round" />
        <rect x={12} y={36} width={26} height={18} rx={2} fill="#9BDADA" />
        <rect x={86} y={36} width={26} height={18} rx={2} fill="#9BDADA" />
        <rect x={51} y={44} width={22} height={34} rx={2} fill="#0A6968" />
      </g>
      {tree(48, 222, 1.1, "#085554")}
      {tree(222, 222, 1, "#085554")}
      {tree(262, 190, 0.7, "#0A6968")}
      {tree(412, 176, 0.8, "#0A6968")}
      {tree(300, 180, 0.6, "#0A6968")}
    </svg>
  );
}

// How work usually runs. The same facts are on /services and /assessment, so
// change them together.
const steps = [
  { big: "2 weeks", text: "Assessment, at a fixed fee" },
  { big: "4–6 weeks", text: "Pilot on your own data" },
  { big: "Yours", text: "The code and the data" },
];

export function WorkSteps() {
  return (
    <ol className="rounded-2xl bg-teal-800 p-8 text-white">
      {steps.map((s, i) => (
        <li key={s.big} className="relative flex gap-5 pb-7 last:pb-0">
          {i < steps.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-[9px] top-8 w-0.5 bg-teal-600"
            />
          )}
          <span
            aria-hidden="true"
            className={`mt-2 h-5 w-5 shrink-0 rounded-full border-4 ${
              i === steps.length - 1
                ? "border-coral-300 bg-coral-300"
                : "border-teal-300 bg-teal-800"
            }`}
          />
          <div>
            <p className="font-display text-3xl font-extrabold tracking-tight">{s.big}</p>
            <p className="text-[17px] text-teal-100">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
