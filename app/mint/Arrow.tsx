export function Arrow({ small = false }: { small?: boolean }) {
  return small ? (
    <svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true">
      <path d="M4 24 23 5m-16 0h16v16" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path stroke="currentColor" strokeWidth="2.3" d="M4 20 20 4M4 4h16v16" />
    </svg>
  );
}
