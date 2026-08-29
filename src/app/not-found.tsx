export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="page-shell flex-1 py-16">
      <h1 className="font-display text-4xl font-semibold text-text">Page not found</h1>
      <p className="mt-3 max-w-3xl text-sm text-text-secondary">
        Password Generator generates a strong password in this browser. This address is not a
        published page.
      </p>
    </main>
  );
}
