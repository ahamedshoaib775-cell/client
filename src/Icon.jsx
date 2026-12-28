const paths = {
  coffee: 'M5 10h12v4a6 6 0 01-12 0zM17 11h1a2.5 2.5 0 010 5h-1.5M9 3c-1 1.5 1 2.5 0 4M13 3c-1 1.5 1 2.5 0 4',
  cold: 'M6 7h12l-1.5 14h-9zM12 7l2-5h3M8 11h4v4H8z',
  food: 'M3 9l9-5 9 5-9 4zM3 9v6l9 5 9-5V9M3 12l9 4 9-4',
  all: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  home: 'M3 11l9-8 9 8M5 10v10h14V10',
  wall: 'M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4',
  pin: 'M12 22s7-7 7-13a7 7 0 00-14 0c0 6 7 13 7 13zM12 6.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z',
};
export default function Icon({ name }) {
  return <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>;
}
