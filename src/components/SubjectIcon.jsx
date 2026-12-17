// One line icon per subject, drawn on a 20px grid to match the rest of the app.
const PATHS = {
  // leaf
  biology: <><path d="M16.5 3.5C9 3.5 4 6.5 4 11.5c0 2.8 2 4.5 4.6 4.5 5 0 7.9-5 7.9-12.5Z" /><path d="M3 17.5c1.6-4 4.4-6.8 8-8.5" /></>,
  // flask
  chemistry: <><path d="M8 2.75v5L3.6 15a1.5 1.5 0 0 0 1.3 2.25h10.2a1.5 1.5 0 0 0 1.3-2.25L12 7.75v-5" /><path d="M6.75 2.75h6.5M5.9 12.25h8.2" /></>,
  // atom
  physics: <><ellipse cx="10" cy="10" rx="8" ry="3.2" transform="rotate(35 10 10)" /><ellipse cx="10" cy="10" rx="8" ry="3.2" transform="rotate(-35 10 10)" /><circle cx="10" cy="10" r=".9" fill="currentColor" /></>,
  // set square
  mathematics: <><path d="M3.25 3.25v13.5h13.5Z" /><path d="M6.75 11.25v2h2" /></>,
  // column
  history: <><path d="M3.5 3.25h13M3.5 16.75h13M5.25 6h9.5" /><path d="M6.75 6v8M10 6v8M13.25 6v8M5.25 14h9.5" /></>,
  // globe
  geography: <><circle cx="10" cy="10" r="7.25" /><path d="M2.75 10h14.5M10 2.75c2.2 2 3.2 4.4 3.2 7.25S12.200 15.250 10 17.250C7.800 15.250 6.800 12.850 6.800 10S7.800 4.750 10 2.750Z" /></>,
  // open book
  english: <path d="M10 5.25C8.200 4 5.800 3.500 2.750 3.500v11.500c3.050 0 5.450.5 7.250 1.750 1.800-1.250 4.200-1.750 7.250-1.750V3.500C14.200 3.500 11.800 4 10 5.250Zm0 0v11.500" />,
  // speech bubbles with é and ñ
  french: 'é',
  spanish: 'ñ',
}

export default function SubjectIcon({ id, className = 'h-5 w-5' }) {
  const art = PATHS[id]
  if (!art) return null
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      aria-hidden
    >
      {typeof art === 'string' ? (
        <>
          <path d="M4.500 3h11A1.750 1.750 0 0 1 17.250 4.750v7.500A1.750 1.750 0 0 1 15.500 14H9.500L6 17v-3H4.500a1.750 1.750 0 0 1-1.750-1.750v-7.500A1.750 1.750 0 0 1 4.500 3Z" />
          <text x="10" y="11.600" textAnchor="middle" fontSize="9" fontWeight="600" fill="currentColor" stroke="none">
            {art}
          </text>
        </>
      ) : (
        art
      )}
    </svg>
  )
}
