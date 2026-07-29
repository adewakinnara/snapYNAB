import { CompletionScreen } from '../components/CompletionScreen';
import { ProgressHeader } from '../components/ProgressHeader';
import { ReviewTable } from '../components/ReviewTable';
import { SideNav } from '../components/SideNav';
import { UploadArea } from '../components/UploadArea';
import { useStatementParser } from '../hooks/useStatementParser';

export function App() {
  const { step, progress, isParsing, error, transactions, parseFiles, setStep, reset } = useStatementParser();

  if (step === 'upload') {
    return (
      <div className="min-h-screen bg-background text-on-background antialiased">
        <header className="sticky top-0 z-50 bg-surface-container-lowest">
          <div className="mx-auto flex h-row-height w-full max-w-7xl items-center justify-between px-space-lg">
            <div className="font-headline-md text-headline-md font-bold text-primary">snapYNAB</div>
          </div>
        </header>
        {error && (
          <div className="mx-auto mt-space-md max-w-3xl rounded-lg border border-error bg-surface-container p-space-md font-body-md text-body-md text-error">
            {error}
          </div>
        )}
        <UploadArea onFiles={parseFiles} isParsing={isParsing} />
        <footer className="mt-auto bg-surface-container-lowest">
          <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-space-xs px-space-lg py-space-md">
            <div className="font-label-md text-label-md text-on-surface-variant">
              © 2026 snapYNAB. Not affiliated with{' '}
              <a href="https://www.ynab.com/" target="_blank" rel="noreferrer" className="hover:text-primary">
                You Need A Budget
              </a>
              .
            </div>
            <div className="flex w-full flex-col items-center justify-between gap-space-xs md:flex-row">
              <a
                href="https://karunaworks.id"
                target="_blank"
                rel="noreferrer"
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary"
              >
                made with ❤️ by karunaworks.id
              </a>
              <a
                href="mailto:hello@karunaworks.id"
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary"
              >
                contact: hello@karunaworks.id
              </a>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background font-body-md text-body-md text-on-background">
      <SideNav step={step} onReset={reset} />
      <main className="relative flex flex-1 flex-col md:ml-sidebar-width">
        <ProgressHeader step={step} progress={progress} />
        {error && (
          <div className="m-space-lg rounded-lg border border-error bg-surface-container p-space-md font-body-md text-body-md text-error">
            {error}
          </div>
        )}
        {isParsing ? (
          <div className="flex flex-1 items-center justify-center p-space-lg">
            <div className="w-full max-w-lg rounded-xl border border-outline-variant bg-surface-container p-space-lg text-center">
              <div className="mb-space-sm font-headline-md text-headline-md text-on-surface">Processing...</div>
              <p className="mb-space-md font-body-md text-body-md text-on-surface-variant">Parsing your uploaded transaction image.</p>
              <div className="h-2 w-full rounded-full bg-surface-container-highest">
                <div className="h-2 rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>
        ) : step === 'review' ? (
          <ReviewTable transactions={transactions} onContinue={() => setStep('download')} />
        ) : (
          <CompletionScreen transactions={transactions} onReset={reset} />
        )}
        <footer className="flex w-full flex-col items-center gap-space-xs border-t border-outline-variant/30 bg-surface-container-lowest px-space-lg py-space-md">
          <span className="font-label-md text-label-md text-on-surface-variant">
            © 2026 snapYNAB. Not affiliated with{' '}
            <a href="https://www.ynab.com/" target="_blank" rel="noreferrer" className="hover:text-primary">
              You Need A Budget
            </a>
            .
          </span>
          <div className="flex w-full flex-col items-center justify-between gap-space-xs md:flex-row">
            <a
              href="https://karunaworks.id"
              target="_blank"
              rel="noreferrer"
              className="font-label-md text-label-md text-on-surface-variant hover:text-primary"
            >
              made with ❤️ by karunaworks.id
            </a>
            <a
              href="mailto:hello@karunaworks.id"
              className="font-label-md text-label-md text-on-surface-variant hover:text-primary"
            >
              contact: hello@karunaworks.id
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
