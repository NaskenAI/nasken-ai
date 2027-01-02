import type { ReactNode } from "react";
import { everyoneStates, mixedStates, onePersonStates } from "@/components/recordingLawsData";
import { resourceSlug, type Topic, topicOf, topics } from "@/components/resourceTopics";
import type { Resource } from "@/components/siteData";

// One picture per resource and per project, drawn from what is inside it. They
// are inline SVG, so there are no image files to load. They are decorative: the
// title and description carry the meaning, so screen readers skip them.
//
// If a fact in a guide changes, change it here too. The state map reads the
// guide's own data, so it can't drift.

const W = 400;
const H = 240;
const ink = "#0B1F2A";
const grey = "#3F5C6B";

function T({
  x,
  y,
  size = 13,
  weight = 600,
  fill = ink,
  anchor = "start",
  children,
}: {
  x: number;
  y: number;
  size?: number;
  weight?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  children: ReactNode;
}) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={weight} fill={fill} textAnchor={anchor}>
      {children}
    </text>
  );
}

const Tick = ({ x, y, color }: { x: number; y: number; color: string }) => (
  <path
    d={`M${x} ${y}l4 4 8-9`}
    fill="none"
    stroke={color}
    strokeWidth={2.6}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
);

// A white spreadsheet that runs off the right and bottom edges.
function Sheet({
  t,
  title,
  cols,
  rows,
}: {
  t: Topic;
  title: string;
  cols: { x: number; label: string }[];
  rows: ReactNode[];
}) {
  return (
    <>
      <rect width={W} height={H} fill={t.pale} />
      <T x={28} y={40} size={17} weight={800} fill={t.deep}>
        {title}
      </T>
      <rect x={28} y={58} width={W} height={H} rx={10} fill="#fff" />
      <path d={`M28 68a10 10 0 0 1 10-10H${W}v32H28z`} fill={t.deep} />
      {cols.map((c) => (
        <T key={c.label} x={c.x} y={79} size={12.5} weight={700} fill="#fff">
          {c.label}
        </T>
      ))}
      {rows.map((row, i) => (
        <g key={i} transform={`translate(0 ${90 + i * 38})`}>
          <path d={`M28 38H${W}`} stroke="#E6EEF2" strokeWidth={1.5} />
          {row}
        </g>
      ))}
    </>
  );
}

const Pill = ({
  x,
  y,
  w,
  fill,
  color,
  children,
}: {
  x: number;
  y: number;
  w: number;
  fill: string;
  color: string;
  children: ReactNode;
}) => (
  <>
    <rect x={x} y={y} width={w} height={22} rx={11} fill={fill} />
    <T x={x + w / 2} y={y + 15.3} size={12} weight={700} fill={color} anchor="middle">
      {children}
    </T>
  </>
);

// Tile map: [column, row] for each state.
const tiles: Record<string, [string, number, number]> = {
  Alaska: ["AK", 0, 0],
  Maine: ["ME", 10, 0],
  Vermont: ["VT", 9, 1],
  "New Hampshire": ["NH", 10, 1],
  Washington: ["WA", 0, 2],
  Idaho: ["ID", 1, 2],
  Montana: ["MT", 2, 2],
  "North Dakota": ["ND", 3, 2],
  Minnesota: ["MN", 4, 2],
  Illinois: ["IL", 5, 2],
  Wisconsin: ["WI", 5, 1],
  Michigan: ["MI", 6, 2],
  "New York": ["NY", 8, 2],
  "Rhode Island": ["RI", 9, 2],
  Massachusetts: ["MA", 10, 2],
  Oregon: ["OR", 0, 3],
  Nevada: ["NV", 1, 3],
  Wyoming: ["WY", 2, 3],
  "South Dakota": ["SD", 3, 3],
  Iowa: ["IA", 4, 3],
  Indiana: ["IN", 5, 3],
  Ohio: ["OH", 6, 3],
  Pennsylvania: ["PA", 7, 3],
  "New Jersey": ["NJ", 8, 3],
  Connecticut: ["CT", 9, 3],
  California: ["CA", 0, 4],
  Utah: ["UT", 1, 4],
  Colorado: ["CO", 2, 4],
  Nebraska: ["NE", 3, 4],
  Missouri: ["MO", 4, 4],
  Kentucky: ["KY", 5, 4],
  "West Virginia": ["WV", 6, 4],
  Virginia: ["VA", 7, 4],
  Maryland: ["MD", 8, 4],
  Delaware: ["DE", 9, 4],
  Arizona: ["AZ", 1, 5],
  "New Mexico": ["NM", 2, 5],
  Kansas: ["KS", 3, 5],
  Arkansas: ["AR", 4, 5],
  Tennessee: ["TN", 5, 5],
  "North Carolina": ["NC", 6, 5],
  "South Carolina": ["SC", 7, 5],
  "District of Columbia": ["DC", 8, 5],
  Oklahoma: ["OK", 3, 6],
  Louisiana: ["LA", 4, 6],
  Mississippi: ["MS", 5, 6],
  Alabama: ["AL", 6, 6],
  Georgia: ["GA", 7, 6],
  Hawaii: ["HI", 0, 7],
  Texas: ["TX", 3, 7],
  Florida: ["FL", 8, 7],
};

function StateMap() {
  const groups = [
    {
      label: "Everyone must agree or know",
      laws: everyoneStates,
      fill: "#1F4E79",
      color: "#FFFFFF",
    },
    {
      label: "Depends, or unclear",
      laws: mixedStates,
      fill: "#8FB6DA",
      color: "#0B1F2A",
    },
    {
      label: "One person is enough",
      laws: onePersonStates,
      fill: "#FFFFFF",
      color: "#1F4E79",
    },
  ];
  const s = 22;
  const gap = 2.5;
  return (
    <>
      <rect width={W} height={H} fill="#DBE8F4" />
      {groups.map((g) =>
        g.laws.map(({ state }) => {
          const tile = tiles[state];
          if (!tile) return null;
          const [code, col, row] = tile;
          const x = 24 + col * (s + gap);
          const y = 24 + row * (s + gap);
          return (
            <g key={state}>
              <rect x={x} y={y} width={s} height={s} rx={4} fill={g.fill} />
              <T
                x={x + s / 2}
                y={y + 15}
                size={10.5}
                weight={700}
                fill={g.color}
                anchor="middle"
              >
                {code}
              </T>
            </g>
          );
        }),
      )}
      {groups.map((g, i) => (
        <g key={g.label} transform={`translate(310 ${52 + i * 56})`}>
          <rect width={16} height={16} rx={4} fill={g.fill} />
          <T x={22} y={13.5} size={17} weight={800} fill="#0B1F2A">
            {g.laws.length}
          </T>
          {g.label.match(/.{1,13}(\s|$)/g)?.map((line, n) => (
            <T key={line} x={0} y={31 + n * 13} size={11} weight={600} fill="#0B1F2A">
              {line.trim()}
            </T>
          ))}
        </g>
      ))}
    </>
  );
}

const covers: Record<string, (t: Topic) => ReactNode> = {
  "ai-scribe-patient-consent-by-state": () => <StateMap />,

  // 2026 study figures quoted in the guide: 18%, 11.5% and about 5% of 356 notes.
  // Bars compare the three with each other. Don't put them on a track: it would
  // make 18% look nearly full.
  "ai-scribe-note-check": (t) => (
    <>
      <rect width={W} height={H} fill={t.ground} />
      <T x={28} y={42} size={14.5} weight={700} fill={t.onGround}>
        Of 356 AI-written notes in one study
      </T>
      {[
        { label: "had something left out", value: "18%", n: 18 },
        { label: "had something made up", value: "11.5%", n: 11.5 },
        { label: "had a serious error", value: "About 5%", n: 5 },
      ].map((b, i) => (
        <g key={b.label} transform={`translate(28 ${62 + i * 56})`}>
          <rect width={(b.n / 18) * (W - 56)} height={16} rx={4} y={28} fill={t.mid} />
          <T x={0} y={20} size={20} weight={800} fill={t.onGround}>
            {b.value}
          </T>
          <T x={[54, 74, 108][i]} y={20} size={14} weight={600} fill={t.onGround}>
            {b.label}
          </T>
        </g>
      ))}
    </>
  ),

  "ai-scribe-patient-consent-massachusetts": (t) => (
    <>
      <rect width={W} height={H} fill={t.ground} />
      <path
        d="M44 32h228a14 14 0 0 1 14 14v54a14 14 0 0 1-14 14H78l-22 20v-20H44a14 14 0 0 1-14-14V46a14 14 0 0 1 14-14z"
        fill="#fff"
      />
      <T x={50} y={68} size={17} weight={700} fill={t.deep}>
        Is that all right with
      </T>
      <T x={50} y={91} size={17} weight={700} fill={t.deep}>
        everyone here?
      </T>
      <path
        d="M262 138h94a14 14 0 0 1 14 14v26a14 14 0 0 1-14 14v18l-20-18h-74a14 14 0 0 1-14-14v-26a14 14 0 0 1 14-14z"
        fill="#0A6968"
      />
      <T x={309} y={171} size={17} weight={700} fill="#fff" anchor="middle">
        Yes, it is.
      </T>
      {[62, 112, 162].map((x, i) => (
        <g key={x} fill={[t.mid, "#A9C7E3", "#0A6968"][i]}>
          <circle cx={x} cy={176} r={15} />
          <path d={`M${x - 24} 240v-14a24 24 0 0 1 48 0v14z`} />
        </g>
      ))}
    </>
  ),

  // The made-up example on /projects/scribecheck. scribecheck flags this one, so
  // run any replacement through it first.
  scribecheck: () => (
    <>
      <rect width={W} height={H} fill="#0B1F2A" />
      <T x={28} y={42} size={13} weight={700} fill="#9AB1BD">
        What the patient said
      </T>
      <T x={28} y={66} size={16} weight={600} fill="#fff">
        I take ibuprofen 400 mg <tspan fill="#9BDADA">three times a day</tspan>.
      </T>
      <path d="M28 88H372" stroke="#28414E" strokeWidth={1.5} />
      <T x={28} y={116} size={13} weight={700} fill="#9AB1BD">
        What the note says
      </T>
      <T x={28} y={140} size={16} weight={600} fill="#fff">
        Ibuprofen 400 mg <tspan fill="#F3D89B">twice daily</tspan>.
      </T>
      <rect x={28} y={168} width={344} height={46} rx={10} fill="#F3E3C0" />
      <path
        d="M50 181l11 20H39z"
        fill="none"
        stroke="#3B2700"
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <path d="M50 188v6" stroke="#3B2700" strokeWidth={2.4} strokeLinecap="round" />
      <T x={74} y={196} size={15} weight={800} fill="#3B2700">
        Changed fact: how often it&apos;s taken
      </T>
    </>
  ),

  "ai-scribe-note-review-sheet": (t) => (
    <Sheet
      t={{ ...t, deep: "#085554" }}
      title="Errors found"
      cols={[
        { x: 44, label: "Type" },
        { x: 140, label: "Part of the note" },
        { x: 268, label: "How serious" },
      ]}
      rows={[
        ["Changed", "Medicines", "Could affect care", "#F3E3C0", "#6B4A12"],
        ["Left out", "Allergies", "Serious harm", "#D3A550", "#0B1F2A"],
        ["Made up", "Examination", "Could affect care", "#F3E3C0", "#6B4A12"],
        ["Changed", "Symptoms", "Could affect care", "#F3E3C0", "#6B4A12"],
      ].map(([type, part, level, fill, color]) => (
        <g key={part}>
          <T x={44} y={24} weight={700}>
            {type}
          </T>
          <T x={140} y={24} fill={grey}>
            {part}
          </T>
          <Pill x={262} y={8} w={126} fill={fill} color={color}>
            {level}
          </Pill>
        </g>
      ))}
    />
  ),

  // Medicare Advantage dates from the guide's first row.
  "cms-0057-f-deadlines": (t) => (
    <>
      <rect width={W} height={H} fill={t.ground} />
      <T x={28} y={42} size={14.5} weight={700} fill={t.onGround}>
        Medicare Advantage plans
      </T>
      {[
        { x: 28, year: "2026", a: "Decision times,", b: "denial reasons" },
        { x: 210, year: "2027", a: "Four data-sharing", b: "connections" },
      ].map((d) => (
        <g key={d.year} transform={`translate(${d.x} 60)`}>
          <rect width={162} height={152} rx={12} fill="#fff" />
          <path d="M0 12A12 12 0 0 1 12 0h138a12 12 0 0 1 12 12v24H0z" fill="#5FC2C1" />
          <T x={81} y={24} size={14} weight={800} fill="#042E2D" anchor="middle">
            January 1
          </T>
          <T x={81} y={84} size={42} weight={800} fill={t.deep} anchor="middle">
            {d.year}
          </T>
          <T x={81} y={113} size={13.5} fill={grey} anchor="middle">
            {d.a}
          </T>
          <T x={81} y={131} size={13.5} fill={grey} anchor="middle">
            {d.b}
          </T>
        </g>
      ))}
    </>
  ),

  "ai-coverage-denials": () => (
    <>
      <rect width={W} height={H} fill="#042E2D" />
      <circle
        cx={98}
        cy={102}
        r={54}
        fill="none"
        stroke="#5FC2C1"
        strokeWidth={2.5}
        strokeDasharray="5 7"
      />
      <rect x={72} y={80} width={52} height={40} rx={10} fill="#5FC2C1" />
      <circle cx={88} cy={100} r={5} fill="#042E2D" />
      <circle cx={108} cy={100} r={5} fill="#042E2D" />
      <path d="M98 80V68" stroke="#5FC2C1" strokeWidth={3} />
      <circle cx={98} cy={65} r={4.5} fill="#5FC2C1" />
      <path
        d="M168 102h50m-11-9 11 9-11 9"
        fill="none"
        stroke="#9BDADA"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={294} cy={102} r={58} fill="#CFEDED" />
      <circle cx={294} cy={86} r={18} fill="#085554" />
      <path d="M260 148.5v-8a34 30 0 0 1 68 0v8a58 58 0 0 1-68 0z" fill="#085554" />
      <circle cx={338} cy={142} r={17} fill="#fff" />
      <Tick x={332} y={143} color="#0A6968" />
      <T x={98} y={200} size={16} weight={700} fill="#CFEDED" anchor="middle">
        AI can help
      </T>
      <T x={294} y={200} size={16} weight={800} fill="#fff" anchor="middle">
        A person decides
      </T>
    </>
  ),

  "ai-inventory-template": (t) => (
    <>
      <rect width={W} height={H} fill="#CFEDED" />
      <rect
        x={76}
        y={26}
        width={276}
        height={240}
        rx={12}
        fill="#9BDADA"
        transform="rotate(5 214 146)"
      />
      <rect x={48} y={30} width={296} height={240} rx={12} fill="#fff" />
      <T x={70} y={64} size={17} weight={800} fill={t.deep}>
        Each AI use, on one line
      </T>
      {[
        "What it does and who owns it",
        "Harm if it is wrong",
        "How often a person checks",
        "The last test, and its result",
      ].map((line, i) => (
        <g key={line} transform={`translate(70 ${80 + i * 38})`}>
          <rect width={22} height={22} rx={6} fill={t.pale} />
          <Tick x={5} y={11.5} color={t.deep} />
          <T x={34} y={16} size={14}>
            {line}
          </T>
        </g>
      ))}
    </>
  ),

  "cms-0057-f-readiness-checklist": (t) => (
    <Sheet
      t={t}
      title="25 items, by plan type"
      cols={[
        { x: 44, label: "No." },
        { x: 84, label: "Area" },
        { x: 246, label: "Status" },
      ]}
      rows={[
        ["1", "Process rules", "Done"],
        ["3", "Yearly reports", "In progress"],
        ["5", "Patient Access API", "In progress"],
        ["6", "Provider Access API", ""],
      ].map(([no, area, status]) => (
        <g key={no}>
          <T x={44} y={24} weight={700} fill={t.deep}>
            {no}
          </T>
          <T x={84} y={24}>
            {area}
          </T>
          {status && (
            <Pill
              x={240}
              y={8}
              w={status === "Done" ? 62 : 98}
              fill={status === "Done" ? t.ground : t.pale}
              color={status === "Done" ? "#fff" : t.deep}
            >
              {status}
            </Pill>
          )}
        </g>
      ))}
    />
  ),

  "ai-inventory-template-massachusetts-health-insurers": (t) => (
    <Sheet
      t={t}
      title="AI inventory"
      cols={[
        { x: 44, label: "AI use" },
        { x: 216, label: "Status" },
        { x: 306, label: "Insurance area" },
      ]}
      rows={[
        ["Request sorting", "In use", "Prior authorization"],
        ["Claims reading", "Pilot", "Claims"],
        ["Member chat", "Proposed", "Customer service"],
        ["", "", ""],
      ].map(([use, status, area], i) => (
        <g key={i}>
          <T x={44} y={24} weight={700}>
            {use}
          </T>
          {status && (
            <Pill
              x={210}
              y={8}
              w={80}
              fill={i ? t.pale : t.ground}
              color={i ? t.deep : "#fff"}
            >
              {status}
            </Pill>
          )}
          <T x={306} y={24} fill={grey}>
            {area}
          </T>
        </g>
      ))}
    />
  ),

  // Six areas and 21 questions, as in the guide and the scorecard.
  "ai-vendor-questions": (t) => (
    <>
      <rect width={W} height={H} fill={t.ground} />
      <T x={24} y={146} size={124} weight={800} fill={t.onGround}>
        21
      </T>
      <T x={30} y={182} size={17} weight={700} fill={t.onGround}>
        questions
      </T>
      {(
        [
          ["What it does", 3],
          ["How well it works", 4],
          ["Patient information", 5],
          ["Fit with our work", 3],
          ["Control and safety", 3],
          ["Price and contract", 3],
        ] as [string, number][]
      ).map(([area, n], i) => (
        <g key={area} transform={`translate(214 ${24 + i * 34})`}>
          <T x={0} y={11} size={12.5} weight={700} fill={t.onGround}>
            {area}
          </T>
          {Array.from({ length: n }, (_, d) => (
            <circle key={d} cx={5 + d * 16} cy={21.5} r={5} fill={i % 2 ? "#0A6968" : t.mid} />
          ))}
        </g>
      ))}
    </>
  ),

  "choose-healthcare-ai-consultant": () => (
    <>
      <rect width={W} height={H} fill="#F8EFDC" />
      {[
        {
          q: "Who will do the work?",
          x: 28,
          y: 28,
          w: 232,
          fill: "#0A6968",
          color: "#FFFFFF",
        },
        {
          q: "Where will our data go?",
          x: 128,
          y: 80,
          w: 244,
          fill: "#fff",
          color: "#0B1F2A",
        },
        {
          q: "How will we know it worked?",
          x: 28,
          y: 132,
          w: 276,
          fill: "#EAD9B4",
          color: "#0B1F2A",
        },
        {
          q: "What do we keep at the end?",
          x: 96,
          y: 184,
          w: 276,
          fill: "#0A6968",
          color: "#FFFFFF",
        },
      ].map((c) => (
        <g key={c.q}>
          <rect x={c.x} y={c.y} width={c.w} height={42} rx={21} fill={c.fill} />
          <T
            x={c.x + c.w / 2}
            y={c.y + 26.5}
            size={15.5}
            weight={700}
            fill={c.color}
            anchor="middle"
          >
            {c.q}
          </T>
        </g>
      ))}
    </>
  ),

  // The made-up example in the guide: 39.5, 6.5 and 3.6 months.
  "ai-pilot-plan": (t) => (
    <>
      <rect width={W} height={H} fill={t.pale} />
      <T x={28} y={42} size={14.5} weight={700} fill={t.deep}>
        Months to pay back, made-up example
      </T>
      {[
        { label: "Cautious", n: 39.5, fill: "#0A6968" },
        { label: "Expected", n: 6.5, fill: "#2FA5A4" },
        { label: "Best", n: 3.6, fill: "#9BDADA" },
      ].map((b, i) => (
        <g key={b.label} transform={`translate(28 ${62 + i * 54})`}>
          <T x={0} y={14} size={13.5} weight={700} fill={t.onGround}>
            {b.label}
          </T>
          <rect y={21} width={(b.n / 39.5) * 290} height={22} rx={5} fill={b.fill} />
          <T x={(b.n / 39.5) * 290 + 10} y={38.5} size={18} weight={800} fill={t.onGround}>
            {b.n}
          </T>
        </g>
      ))}
    </>
  ),

  // The example scores in the Compare tab: 73 and 38 out of 100.
  "ai-vendor-scorecard": (t) => (
    <>
      <rect width={W} height={H} fill={t.pale} />
      <T x={28} y={40} size={17} weight={800} fill={t.deep}>
        Compare
      </T>
      {[
        {
          x: 28,
          name: "Example Vendor A",
          n: 73,
          note: "Worth a trial",
          fill: "#2FA5A4",
        },
        { x: 210, name: "Example Vendor B", n: 38, note: "Not yet", fill: "#9AB1BD" },
      ].map((v) => (
        <g key={v.name} transform={`translate(${v.x} 58)`}>
          <rect width={162} height={200} rx={12} fill="#fff" />
          <T x={81} y={28} size={13.5} weight={700} anchor="middle">
            {v.name}
          </T>
          <path d="M31 104a50 50 0 0 1 100 0" fill="none" stroke="#E6EEF2" strokeWidth={13} />
          <path
            d="M31 104a50 50 0 0 1 100 0"
            fill="none"
            stroke={v.fill}
            strokeWidth={13}
            pathLength={100}
            strokeDasharray={`${v.n} 100`}
          />
          <T x={81} y={106} size={30} weight={800} anchor="middle">
            {v.n}
          </T>
          <T x={81} y={124} size={12} fill={grey} anchor="middle">
            out of 100
          </T>
          <T x={81} y={154} size={14} weight={800} fill={t.deep} anchor="middle">
            {v.note}
          </T>
        </g>
      ))}
    </>
  ),

  // Example rows from the planner's weekly log.
  "ai-pilot-planner": (t) => (
    <Sheet
      t={{ ...t, deep: "#28414E" }}
      title="Weekly log"
      cols={[
        { x: 44, label: "Week" },
        { x: 124, label: "Cases" },
        { x: 196, label: "To a person" },
        { x: 306, label: "Errors" },
      ]}
      rows={[
        ["Feb 1", "210", "38", "9"],
        ["Feb 8", "265", "41", "6"],
        ["", "", "", ""],
        ["", "", "", ""],
      ].map(([week, cases, person, errors], i) => (
        <g key={i}>
          <T x={44} y={24} weight={700}>
            {week}
          </T>
          <T x={124} y={24} fill={grey}>
            {cases}
          </T>
          <T x={196} y={24} fill={grey}>
            {person}
          </T>
          {errors && (
            <Pill x={300} y={8} w={44} fill="#F3E3C0" color={t.onGround}>
              {errors}
            </Pill>
          )}
        </g>
      ))}
    />
  ),

  "chatgpt-patient-information": (t) => (
    <>
      <rect width={W} height={H} fill={t.ground} />
      <rect x={28} y={28} width={344} height={184} rx={14} fill="#fff" />
      <path d="M28 42a14 14 0 0 1 14-14h316a14 14 0 0 1 14 14v18H28z" fill="#E6EEF2" />
      {[46, 62, 78].map((x) => (
        <circle key={x} cx={x} cy={44} r={4.5} fill={t.mid} />
      ))}
      <rect x={128} y={76} width={224} height={62} rx={12} fill="#E6EEF2" />
      <T x={144} y={101} size={13.5} weight={700}>
        Patient
      </T>
      <rect x={198} y={89} width={136} height={15} rx={3} fill={ink} />
      <T x={144} y={125} size={13.5} weight={700}>
        Born
      </T>
      <rect x={198} y={113} width={92} height={15} rx={3} fill={ink} />
      <rect x={48} y={154} width={304} height={42} rx={21} fill={t.deep} />
      <rect x={66} y={173} width={16} height={12} rx={3} fill="#fff" />
      <path d="M69.5 173v-4a4.5 4.5 0 0 1 9 0v4" fill="none" stroke="#fff" strokeWidth={2.4} />
      <T x={94} y={180} size={14.5} weight={700} fill="#fff">
        First, a signed agreement
      </T>
    </>
  ),

  "clinic-ai-policy": (t) => (
    <>
      <rect width={W} height={H} fill="#E6EEF2" />
      {[
        "Approved tools",
        "Patient information",
        "Checking",
        "Limits",
        "Telling patients",
        "Buying",
        "Problems",
        "Owner",
      ].map((s, i) => {
        const dark = [0, 3, 4, 7].includes(i);
        return (
          <g
            key={s}
            transform={`translate(${24 + (i % 2) * 180} ${24 + Math.floor(i / 2) * 50})`}
          >
            <rect width={172} height={42} rx={9} fill={dark ? t.deep : "#fff"} />
            <T x={14} y={26.5} size={14} weight={700} fill={dark ? "#fff" : t.deep}>
              {s}
            </T>
          </g>
        );
      })}
    </>
  ),

  "ai-policy-template-for-clinics": (t) => (
    <>
      <rect width={W} height={H} fill={t.pale} />
      <rect
        x={160}
        y={42}
        width={200}
        height={240}
        rx={6}
        fill="#C8D7DF"
        transform="rotate(7 260 160)"
      />
      <rect x={60} y={28} width={244} height={260} rx={6} fill="#fff" />
      <T x={82} y={64} size={17} weight={800} fill={t.deep}>
        AI policy for
      </T>
      <rect x={82} y={74} width={112} height={24} rx={3} fill="#FFE58A" />
      <T x={89} y={91} size={15} weight={700} fill="#3B2700">
        [clinic name]
      </T>
      {[
        "1. Use approved tools only",
        "2. Protect patient information",
        "3. Check the work",
      ].map((h, i) => (
        <g key={h} transform={`translate(82 ${120 + i * 40})`}>
          <T x={0} y={8} size={13} weight={700}>
            {h}
          </T>
          <rect y={17} width={i === 1 ? 160 : 196} height={6} rx={3} fill="#E6EEF2" />
        </g>
      ))}
    </>
  ),

  // ---- Projects. All figures are made-up examples, as on the project pages. ----

  "evidence-checker": (t) => (
    <>
      <rect width={W} height={H} fill="#CFEDED" />
      <rect x={28} y={28} width={150} height={230} rx={10} fill="#fff" />
      {[50, 64, 78].map((y, i) => (
        <rect key={y} x={44} y={y} width={[96, 118, 84][i]} height={6} rx={3} fill="#E6EEF2" />
      ))}
      <rect x={38} y={96} width={130} height={32} rx={6} fill="#F3E3C0" />
      <T x={48} y={117} size={13.5} weight={700}>
        AHI: 15.0 / hour
      </T>
      {[144, 158, 172, 186, 200, 214].map((y, i) => (
        <rect
          key={y}
          x={44}
          y={y}
          width={[118, 90, 108, 70, 118, 96][i]}
          height={6}
          rx={3}
          fill="#E6EEF2"
        />
      ))}
      <path
        d="M170 112h10c10 0 12-6 12-16V66c0-8 4-11 12-11"
        fill="none"
        stroke={t.deep}
        strokeWidth={2.5}
        strokeDasharray="2 6"
        strokeLinecap="round"
      />
      {[
        { q: "Sleep test result", a: "Found on page 2", ok: true },
        { q: "Follow-up visit date", a: "Needs review", ok: false },
        { q: "Symptoms improved", a: "Needs review", ok: false },
      ].map((c, i) => (
        <g key={c.q} transform={`translate(206 ${28 + i * 64})`}>
          <rect width={168} height={54} rx={10} fill={c.ok ? t.ground : "#fff"} />
          <T x={14} y={23} size={13} weight={700} fill={c.ok ? "#fff" : ink}>
            {c.q}
          </T>
          <T x={14} y={42} size={12.5} fill={c.ok ? "#CFEDED" : "#6B4A12"}>
            {c.a}
          </T>
        </g>
      ))}
    </>
  ),

  // The follow-up window in Medicare's CPAP policy: day 31 to day 91.
  "policy-to-rules": (t) => {
    const at = (day: number) => 28 + (day / 120) * 344;
    return (
      <>
        <rect width={W} height={H} fill={t.ground} />
        <T x={28} y={44} size={15} weight={700} fill="#fff">
          Was the follow-up visit on time?
        </T>
        <rect x={28} y={92} width={344} height={26} rx={6} fill="#085554" />
        <rect x={at(31)} y={92} width={at(91) - at(31)} height={26} rx={6} fill="#9BDADA" />
        <T
          x={(at(31) + at(91)) / 2}
          y={110}
          size={13.5}
          weight={800}
          fill="#042E2D"
          anchor="middle"
        >
          Day 31 to 91
        </T>
        {[
          { day: 30, label: "Day 30", ok: false, x: at(31) - 36 },
          { day: 31, label: "Day 31", ok: true, x: at(31) + 36 },
          { day: 91, label: "Day 91", ok: true, x: at(91) - 36 },
          { day: 92, label: "Day 92", ok: false, x: at(91) + 36 },
        ].map((d) => (
          <g key={d.day}>
            <path d={`M${at(d.day)} 122L${d.x} 148`} stroke="#9BDADA" strokeWidth={1.5} />
            <rect
              x={d.x - 32}
              y={148}
              width={64}
              height={54}
              rx={9}
              fill={d.ok ? "#fff" : "#085554"}
            />
            <T
              x={d.x}
              y={170}
              size={13}
              weight={700}
              fill={d.ok ? ink : "#fff"}
              anchor="middle"
            >
              {d.label}
            </T>
            <T
              x={d.x}
              y={189}
              size={13}
              weight={800}
              fill={d.ok ? t.deep : "#F3E3C0"}
              anchor="middle"
            >
              {d.ok ? "Yes" : "No"}
            </T>
          </g>
        ))}
      </>
    );
  },

  "payer-data-scorecard": (t) => (
    <Sheet
      t={t}
      title="Problems found"
      cols={[
        { x: 44, label: "Check" },
        { x: 212, label: "Insurer A" },
        { x: 306, label: "Insurer B" },
      ]}
      rows={[
        ["Missing birth dates", "0", "3"],
        ["Broken links", "0", "4"],
        ["Duplicates", "0", "2"],
        ["Late records", "0", "5"],
      ].map(([check, a, b]) => (
        <g key={check}>
          <T x={44} y={24} weight={700}>
            {check}
          </T>
          <T x={240} y={24} size={14} fill={grey} anchor="middle">
            {a}
          </T>
          <Pill x={314} y={8} w={40} fill="#F3E3C0" color="#6B4A12">
            {b}
          </Pill>
        </g>
      ))}
    />
  ),

  // 80 approved, 6 partly approved, 10 denied, 4 withdrawn.
  "prior-authorization-metrics": (t) => (
    <>
      <rect width={W} height={H} fill="#CFEDED" />
      <T x={28} y={44} size={15} weight={700} fill={t.deep}>
        Percent approved, same 100 requests
      </T>
      {[
        { n: 80, label: "80.0%", text: "counted one way", fill: "#fff" },
        { n: 89.6, label: "89.6%", text: "counted another way", fill: t.ground },
      ].map((b, i) => (
        <g key={b.label} transform={`translate(28 ${66 + i * 78})`}>
          <rect width={344} height={64} rx={10} fill="#9BDADA" />
          <rect width={(b.n / 100) * 344} height={64} rx={10} fill={b.fill} />
          <T x={18} y={41} size={27} weight={800} fill={i ? "#fff" : t.deep}>
            {b.label}
          </T>
          <T x={118} y={39} size={13.5} fill={i ? "#CFEDED" : grey}>
            {b.text}
          </T>
        </g>
      ))}
    </>
  ),

  // ---- Other tools on /rural-health ----

  "remote-patient-monitoring": (t) => {
    const readings = [128, 131, 127, 133, 130, 136, 141, 148];
    const points = readings.map((v, i) => [40 + i * 45, 196 - (v - 120) * 4.1] as const);
    const [lastX, lastY] = points[points.length - 1];
    return (
      <>
        <rect width={W} height={H} fill="#CFEDED" />
        <T x={28} y={42} size={15} weight={700} fill={t.deep}>
          Blood pressure at home, made-up
        </T>
        {[92, 130, 168, 206].map((y) => (
          <path key={y} d={`M28 ${y}H372`} stroke="#fff" strokeWidth={2} />
        ))}
        <polyline
          points={points.map((q) => q.join(",")).join(" ")}
          fill="none"
          stroke={t.ground}
          strokeWidth={4}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {points.slice(0, -1).map(([x, y]) => (
          <circle
            key={x}
            cx={x}
            cy={y}
            r={5.5}
            fill="#fff"
            stroke={t.ground}
            strokeWidth={3}
          />
        ))}
        <circle cx={lastX} cy={lastY} r={9} fill="#D3A550" stroke="#fff" strokeWidth={3} />
        <rect x={214} y={66} width={118} height={32} rx={16} fill="#fff" />
        <T x={273} y={87} size={13.5} weight={700} fill="#6B4A12" anchor="middle">
          May need a call
        </T>
      </>
    );
  },

  interoperability: (t) => (
    <>
      <rect width={W} height={H} fill={t.ground} />
      <rect x={28} y={44} width={136} height={152} rx={10} fill="#fff" />
      <path d="M28 54a10 10 0 0 1 10-10h116a10 10 0 0 1 10 10v24H28z" fill="#CFEDED" />
      <T x={42} y={67} size={13} weight={800} fill={t.deep}>
        labs.csv
      </T>
      {[101, 124, 147, 170].map((y, i) => (
        <g key={y} fill="#C8D7DF">
          <rect x={42} y={y} width={28} height={8} rx={3} />
          <rect x={80} y={y} width={[30, 24, 30, 26][i]} height={8} rx={3} />
          <rect x={120} y={y} width={[24, 30, 20, 28][i]} height={8} rx={3} />
        </g>
      ))}
      <path
        d="M178 120h40m-10-9 10 9-10 9"
        fill="none"
        stroke="#9BDADA"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {["Patient", "Observation", "Encounter"].map((name, i) => (
        <g key={name} transform={`translate(232 ${44 + i * 54})`}>
          <rect width={140} height={44} rx={10} fill={i ? "#085554" : "#9BDADA"} />
          <T x={16} y={27.5} size={14} weight={700} fill={i ? "#fff" : "#042E2D"}>
            {name}
          </T>
        </g>
      ))}
    </>
  ),
};

// A picture by name, for projects and tools.
export function Cover({ slug, className = "" }: { slug: string; className?: string }) {
  const t = topics[topicOf(slug)];
  const draw = covers[slug];
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      aria-hidden="true"
      focusable="false"
      className={`block h-auto w-full ${className}`}
    >
      {/* Something new with no picture yet gets its topic's color. */}
      {draw ? draw(t) : <rect width={W} height={H} fill={t.ground} />}
    </svg>
  );
}

export default function ResourceCover({
  item,
  className = "",
}: {
  item: Resource;
  className?: string;
}) {
  return <Cover slug={resourceSlug(item.href)} className={className} />;
}
