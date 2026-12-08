/** Flag of the Democratic Republic of the Congo. */
export function DrcFlag({ className = "drc-flag", title }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox="0 0 4 3" role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <rect width="4" height="3" fill="#007FFF" />
      <polygon points="0,3 0,2.25 3,0 4,0 4,0.75 1,3" fill="#F7D618" />
      <polygon points="0,3 0,2.55 3.4,0 4,0 4,0.45 0.6,3" fill="#CE1021" />
      <polygon
        points="0.780,0.300 0.880,0.582 1.179,0.590 0.942,0.773 1.027,1.060 0.780,0.890 0.533,1.060 0.618,0.773 0.381,0.590 0.680,0.582"
        fill="#F7D618"
      />
    </svg>
  );
}
