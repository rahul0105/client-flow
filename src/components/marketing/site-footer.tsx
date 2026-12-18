const GITHUB_URL = "https://github.com/rahul0105/client-flow";

export function SiteFooter() {
  // Runs on the server each time the page is built, so the year stays current.
  const year = new Date().getFullYear();

  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row">
        <p>&copy; {year} ClientFlow. Built by Rahul Chourasia.</p>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground"
        >
          View on GitHub
        </a>
      </div>
    </footer>
  );
}
