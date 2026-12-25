const fields = [
  { label: "Borrower", valueWidth: 92 },
  { label: "Employer", valueWidth: 106 },
  { label: "Income", valueWidth: 80, highlightWidth: 122 },
  { label: "Assets", valueWidth: 64 },
  { label: "Property", valueWidth: 100 },
  { label: "Loan amount", valueWidth: 70, highlightWidth: 86 },
];

const heading = { fontFamily: "Outfit, Arial, sans-serif", fontWeight: 600, fill: "#10223a" };

export function LoanDocumentsIllustration() {
  return (
    <svg aria-hidden="true" className="flyer-documents" width="345" height="345" viewBox="0 0 430 430">
      <g transform="translate(-6 -62) rotate(13 300 230)">
        <rect x="196" y="48" width="236" height="306" fill="#6ba9d8" />
        <rect x="188" y="40" width="236" height="306" fill="#dcecf8" />
        <text x="208" y="74" fontSize="17" {...heading}>Bank statement</text>
      </g>
      <g transform="translate(4 -24) rotate(4 250 230)">
        <rect x="130" y="68" width="236" height="306" fill="#6ba9d8" />
        <rect x="122" y="60" width="236" height="306" fill="#eef6fc" />
        <text x="142" y="94" fontSize="17" {...heading}>Pay stub</text>
      </g>
      <g transform="rotate(-6 170 260)">
        <rect x="52" y="104" width="252" height="312" fill="#6ba9d8" />
        <rect x="42" y="94" width="252" height="312" fill="#ffffff" />
        <text x="64" y="132" fontSize="21" {...heading}>Loan application</text>
        <rect x="64" y="148" width="208" height="2" fill="#10223a" />
        {fields.map(({ label, valueWidth, highlightWidth }, index) => {
          const y = 180 + index * 36;
          return (
            <g key={label}>
              {highlightWidth && <rect x="150" y={y - 17} width={highlightWidth} height="25" fill="#ffdf3d" />}
              <text x="64" y={y} fontFamily="Inter, Arial, sans-serif" fontSize="13" fill="#10223a">{label}</text>
              <rect x="158" y={y - 7} width={valueWidth} height="6" fill="#10223a" />
              {index < fields.length - 1 && <rect x="64" y={y + 12} width="208" height="1" fill="#c3d3e0" />}
            </g>
          );
        })}
      </g>
      <g transform="translate(236 336) rotate(-38)">
        <path d="M0 0 L18 -13 L18 13 L4 7 Z" fill="#e0b800" />
        <path d="M18 -13 L40 -20 L40 20 L18 13 Z" fill="#10223a" />
        <rect x="40" y="-20" width="150" height="40" rx="5" fill="#ffdf3d" />
        <rect x="40" y="6" width="150" height="14" rx="5" fill="#e0b800" />
        <rect x="150" y="-20" width="14" height="40" fill="#10223a" />
      </g>
    </svg>
  );
}
