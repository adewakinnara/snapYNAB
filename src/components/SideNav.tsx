import { Download, FileUp, Plus, TableProperties } from 'lucide-react';
import type { WorkflowStep } from '../store/parserStore';

interface SideNavProps {
  step: WorkflowStep;
  onReset: () => void;
}

const items = [
  { key: 'upload', label: 'Upload', icon: FileUp },
  { key: 'review', label: 'Review', icon: TableProperties },
  { key: 'download', label: 'Download', icon: Download }
] as const;

export function SideNav({ step, onReset }: SideNavProps) {
  return (
    <aside className="fixed left-0 top-0 z-20 hidden h-full w-sidebar-width flex-col border-r border-outline-variant bg-surface-dim md:flex">
      <div className="border-b border-outline-variant/30 p-space-lg">
        <h1 className="font-headline-md text-headline-md text-on-surface">snapYNAB</h1>
        <p className="mt-1 font-label-md text-label-md text-on-surface-variant">Conversion Pipeline</p>
      </div>
      <nav className="flex-1 space-y-space-sm px-space-md py-space-md">
        {items.map((item) => {
          const Icon = item.icon;
          const active = item.key === step;
          return (
            <div
              key={item.key}
              className={[
                'flex items-center gap-space-sm rounded px-space-md py-space-sm font-label-md text-label-md transition-colors',
                active
                  ? 'border-l-4 border-primary bg-surface-container-high text-primary'
                  : 'text-on-surface-variant hover:bg-surface-container'
              ].join(' ')}
            >
              <Icon size={18} fill={active ? 'currentColor' : 'none'} />
              {item.label}
            </div>
          );
        })}
      </nav>
      <div className="p-space-md">
        <button
          className="flex w-full items-center justify-center gap-space-xs rounded-lg border border-outline-variant bg-surface-container px-space-md py-space-sm font-label-md text-label-md text-primary transition-colors hover:bg-surface-container-high"
          onClick={onReset}
        >
          <Plus size={16} />
          New Conversion
        </button>
      </div>
    </aside>
  );
}
