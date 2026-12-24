// Minimal stroke icon set (original drawings).
const P: Record<string, string> = {
  inbox: 'M4 13l2.5-7h11L20 13M4 13v5h16v-5M4 13h4.5a3.5 3.5 0 007 0H20',
  today: 'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4',
  upcoming: 'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4M9 14h2M13 14h2M9 17h2',
  filter: 'M4 5h16l-6 8v6l-4-2v-4z',
  label: 'M3 12V4h8l10 10-8 8z M7.5 7.5h.01',
  hash: 'M9 4L7 20M17 4l-2 16M4 9h16M3 15h16',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  plus: 'M12 5v14M5 12h14',
  search: 'M11 4a7 7 0 110 14 7 7 0 010-14zM20 20l-4-4',
  settings: 'M12 9a3 3 0 110 6 3 3 0 010-6zM19 12l2-1-1-3-2 .2-1.3-1.5.2-2-3-1-1 2h-1.8l-1-2-3 1 .2 2L6 7.2 4 7l-1 3 2 1v2l-2 1 1 3 2-.2 1.3 1.5-.2 2 3 1 1-2h1.8l1 2 3-1-.2-2 1.3-1.5 2 .2 1-3-2-1z',
  done: 'M12 3a9 9 0 110 18 9 9 0 010-18zM8 12l3 3 5-6',
  activity: 'M3 12h4l3-8 4 16 3-8h4',
  trophy: 'M8 4h8v5a4 4 0 01-8 0zM8 6H5a3 3 0 003 4M16 6h3a3 3 0 01-3 4M12 13v4M8 20h8M9 17h6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  more: 'M6 12h.01M12 12h.01M18 12h.01',
  close: 'M6 6l12 12M18 6L6 18',
  chevron: 'M9 6l6 6-6 6',
  down: 'M6 9l6 6 6-6',
  flag: 'M5 21V4M5 4h11l-2 4 2 4H5',
  calendar: 'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4',
  clock: 'M12 3a9 9 0 110 18 9 9 0 010-18zM12 7v5l3 2',
  repeat: 'M4 9a6 6 0 016-5h6l-2-2M20 15a6 6 0 01-6 5H8l2 2M17 2l3 3-3 3M7 22l-3-3 3-3',
  bell: 'M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4',
  comment: 'M4 5h16v11H9l-5 4z',
  attach: 'M8 12l6-6a3 3 0 014 4l-8 8a5 5 0 01-7-7l7-7',
  trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
  edit: 'M4 20h4L19 9l-4-4L4 16zM14 6l4 4',
  copy: 'M8 8h12v12H8zM4 16V4h12',
  star: 'M12 3l2.7 5.6 6.2.9-4.5 4.3 1 6.2L12 17l-5.5 3 1-6.2L3 9.5l6.2-.9z',
  archive: 'M3 5h18v4H3zM5 9v11h14V9M10 13h4',
  board: 'M4 4h5v16H4zM10 4h5v10h-5zM16 4h4v13h-4z',
  list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
  table: 'M3 5h18v14H3zM3 10h18M3 15h18M9 5v14',
  deadline: 'M12 3a9 9 0 110 18 9 9 0 010-18zM12 12l4-4M12 3v2',
  hourglass: 'M7 3h10M7 21h10M8 3c0 6 8 6 8 9s-8 3-8 9M16 3c0 6-8 6-8 9',
  mic: 'M12 3a3 3 0 013 3v6a3 3 0 01-6 0V6a3 3 0 013-3zM5 11a7 7 0 0014 0M12 18v3',
  sound: 'M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11',
  sun: 'M12 8a4 4 0 110 8 4 4 0 010-8zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  undo: 'M9 14L4 9l5-5M4 9h11a5 5 0 010 10h-3',
  play: 'M7 4l13 8-13 8z',
  upload: 'M12 16V4M7 9l5-5 5 5M4 20h16',
  drag: 'M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01',
  section: 'M4 6h16M4 12h10M4 18h16',
  left: 'M15 6l-6 6 6 6',
};

export function Icon({ name, size = 18, className, fill }: { name: string; size?: number; className?: string; fill?: boolean }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={P[name] ?? P.more} />
    </svg>
  );
}
