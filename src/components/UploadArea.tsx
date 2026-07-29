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
    <section className="mx-auto flex w-full max-w-5xl flex-col items-center justify-center p-4 md:p-6">
      <div className="mb-6 w-full text-center">
        <h1 className="mb-2 font-headline-lg text-headline-lg text-on-surface">Turn Bank Statements into YNAB Transactions</h1>
        <p className="mx-auto max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
          Upload a bank statement photo or unprotected PDF, review the parsed transactions, and download a YNAB-ready CSV. Say goodbye to manual data entry and hello to financial clarity.
        </p>
      </div>

      <div className="mb-6 grid w-full grid-cols-1 gap-4 md:grid-cols-3">
        {[
          { icon: FileText, title: '1. Upload Statement', body: 'Upload a clear photo or an unprotected, no-password PDF of your bank statement.' },
          { icon: FileImage, title: '2. Auto Parsing', body: 'We extract the date, amount, and description automatically.' },
          { icon: CloudUpload, title: '3. Download CSV', body: 'Review the transactions and download a CSV in the format YNAB accepts for import.' }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex flex-col items-center rounded-xl border border-surface-variant bg-surface-container-low p-4 text-center shadow-md">
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-highest text-primary">
                <Icon size={20} />
              </div>
              <h3 className="mb-1 font-headline-md text-headline-md text-on-surface">{item.title}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">{item.body}</p>
            </div>
          );
        })}
      </div>

      <div
        className={[
          'flex w-full max-w-3xl cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center shadow-lg transition-colors',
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
        <CloudUpload className="mb-2 text-outline" size={48} />
        <h2 className="mb-1 font-headline-md text-headline-md text-on-surface">Drag & Drop Bank Statement</h2>
        <p className="mb-4 font-body-md text-body-md text-on-surface-variant">JPEG, PNG, or unprotected PDF, up to 10MB</p>
        <input ref={inputRef} className="hidden" type="file" accept="application/pdf,image/jpeg,image/png" multiple onChange={handleChange} />
        <button
          className="rounded-lg bg-primary-container px-8 py-3 font-label-md text-label-md text-on-primary-container shadow-md transition-colors hover:bg-primary disabled:cursor-not-allowed disabled:opacity-70"
          disabled={isParsing}
          type="button"
        >
          {isParsing ? 'Processing...' : 'Upload Bank Statement'}
        </button>
      </div>
    </section>
  );
}
