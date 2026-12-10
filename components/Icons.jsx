const T = 'M16.6 5.8c-.7-.8-1.1-1.8-1.1-2.8h-2.8v12.4c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5 1.1-2.5 2.5-2.5c.3 0 .5 0 .8.1V9.1c-.3 0-.5-.1-.8-.1-3 0-5.4 2.4-5.4 5.4S7.2 19.8 10.2 19.8s5.4-2.4 5.4-5.4V9.1c1.1.8 2.4 1.2 3.8 1.2V7.5c-1 0-2-.6-2.8-1.7z';

/* Render once near the top of the page: gives the Instagram icon its gradient */
export function IconDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <linearGradient id="ig" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#feda75" /><stop offset=".35" stopColor="#fa7e1e" /><stop offset=".6" stopColor="#d62976" /><stop offset="1" stopColor="#4f5bd5" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export const Icon = {
  facebook: () => (
    <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#1877F2" /><path fill="#fff" d="M26.6 38V26.2h4l.6-4.6h-4.6v-3c0-1.3.4-2.2 2.3-2.2h2.4v-4.1c-.4-.1-1.9-.2-3.5-.2-3.5 0-5.9 2.1-5.9 6v3.5h-4v4.6h4V38z" /></svg>
  ),
  instagram: () => (
    <svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="13" fill="url(#ig)" /><rect x="12" y="12" width="24" height="24" rx="7" fill="none" stroke="#fff" strokeWidth="2.6" /><circle cx="24" cy="24" r="5.6" fill="none" stroke="#fff" strokeWidth="2.6" /><circle cx="31" cy="17" r="1.7" fill="#fff" /></svg>
  ),
  tiktok: () => (
    <svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="13" fill="#000" /><g transform="translate(9 9) scale(1.25)"><path fill="#25F4EE" transform="translate(-.7 -.5)" d={T} /><path fill="#FE2C55" transform="translate(.7 .5)" d={T} /><path fill="#fff" d={T} /></g></svg>
  ),
};
