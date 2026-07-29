import { ChangeEvent, DragEvent, useRef, useState } from 'react';
import { CloudUpload, FileImage, FileText } from 'lucide-react';

interface UploadAreaProps {
  onFiles: (files: File[]) => void;
  isParsing: boolean;
}

export function UploadArea({ onFiles, isParsing }: UploadAreaProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const acceptFiles = (files: FileList | null) => {
    const accepted = Array.from(files ?? []).filter((file) =>
      ['application/pdf', 'image/jpeg', 'image/png'].includes(file.type)
    );
    if (accepted.length > 0) {
      onFiles(accepted);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    acceptFiles(event.dataTransfer.files);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    acceptFiles(event.target.files);
  };

  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col items-center justify-center p-3 md:p-6">
      <div className="mb-3 w-full text-center md:mb-6">
        <h1 className="mb-1 text-lg font-bold leading-tight text-on-surface md:mb-2 md:font-headline-lg md:text-headline-lg">
          Turn Bank Statements into YNAB Transactions
        </h1>
        <p className="mx-auto hidden max-w-2xl font-body-lg text-body-lg text-on-surface-variant md:block">
          Upload a bank statement photo or unprotected PDF, review the parsed transactions, and download a YNAB-ready CSV. Say goodbye to manual data entry and hello to financial clarity.
        </p>
        <p className="mx-auto max-w-md font-body-md text-body-md text-on-surface-variant md:hidden">
          Photo or unprotected PDF in, YNAB-ready CSV out.
        </p>
      </div>

      <div className="mb-3 grid w-full grid-cols-3 gap-2 md:mb-6 md:gap-4">
        {[
          { icon: FileText, title: '1. Upload', body: 'Upload a clear photo or an unprotected, no-password PDF of your bank statement.' },
          { icon: FileImage, title: '2. Parse', body: 'We extract the date, amount, and description automatically.' },
          { icon: CloudUpload, title: '3. Download', body: 'Review the transactions and download a CSV in the format YNAB accepts for import.' }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex flex-col items-center rounded-lg border border-surface-variant bg-surface-container-low p-2 text-center shadow-md md:rounded-xl md:p-4"
            >
              <div className="mb-1 flex h-7 w-7 items-center justify-center rounded-full bg-surface-container-highest text-primary md:mb-2 md:h-10 md:w-10">
                <Icon size={14} className="md:hidden" />
                <Icon size={20} className="hidden md:block" />
              </div>
              <h3 className="text-[11px] font-semibold leading-tight text-on-surface md:mb-1 md:font-headline-md md:text-headline-md">
                {item.title}
              </h3>
              <p className="hidden font-body-md text-body-md text-on-surface-variant md:block">{item.body}</p>
            </div>
          );
        })}
      </div>

      <div
        className={[
          'flex w-full max-w-3xl cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-4 text-center shadow-lg transition-colors md:p-8',
          dragging ? 'border-primary bg-surface-container' : 'border-outline-variant bg-surface-dim hover:bg-surface-container'
        ].join(' ')}
        onClick={() => inputRef.current?.click()}
        onDragEnter={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        <CloudUpload className="mb-1 text-outline md:mb-2" size={32} />
        <h2 className="mb-1 font-headline-md text-headline-md text-on-surface">Drag & Drop Bank Statement</h2>
        <p className="mb-3 font-body-md text-body-md text-on-surface-variant md:mb-4">JPEG, PNG, or unprotected PDF, up to 10MB</p>
        <input ref={inputRef} className="hidden" type="file" accept="application/pdf,image/jpeg,image/png" multiple onChange={handleChange} />
        <button
          className="rounded-lg bg-primary-container px-6 py-2 font-label-md text-label-md text-on-primary-container shadow-md transition-colors hover:bg-primary disabled:cursor-not-allowed disabled:opacity-70 md:px-8 md:py-3"
          disabled={isParsing}
          type="button"
        >
          {isParsing ? 'Processing...' : 'Upload Bank Statement'}
        </button>
      </div>
    </section>
  );
}
