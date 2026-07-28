import type { WorkflowStep } from '../store/parserStore';

const stepMeta: Record<WorkflowStep, { label: string; width: string; count: string }> = {
  upload: { label: 'Upload', width: '33%', count: 'Step 1 of 3' },
  review: { label: 'Map Columns', width: '66%', count: 'Step 2 of 3' },
  download: { label: 'Ready for YNAB', width: '100%', count: 'Step 3 of 3' }
};

export function ProgressHeader({ step, progress }: { step: WorkflowStep; progress?: number }) {
  const meta = stepMeta[step];
  const width = progress && step === 'review' ? `${progress}%` : meta.width;

  return (
    <>
      <div className="h-1 w-full bg-surface-container">
        <div className="h-full bg-primary transition-all duration-500 ease-out" style={{ width }} />
      </div>
      <div className="flex w-full items-center justify-between border-b border-outline-variant/30 bg-surface-container-lowest px-space-lg py-space-sm">
        <span className="font-label-md text-label-md text-on-surface-variant">{meta.count}</span>
        <span className="font-label-md text-label-md text-primary">{meta.label}</span>
      </div>
    </>
  );
}
