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
    <section className="mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center justify-center p-6 md:p-12">
      <div className="mb-12 w-full text-center">
        <h1 className="mb-4 font-headline-lg text-headline-lg text-on-surface">Turn Receipts into YNAB Transactions</h1>
        <p className="mx-auto max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
          Snap a photo, review the parsed data, and export directly to Your Need A Budget. Say goodbye to manual data entry and hello to financial clarity.
        </p>
      </div>

      <div className="mb-12 grid w-full grid-cols-1 gap-6 md:grid-cols-3">
        {[
          { icon: FileText, title: '1. Snap & Upload', body: 'Upload a clear JPEG or PNG of your receipt.' },
          { icon: FileImage, title: '2. AI Parsing', body: 'We extract the date, vendor, total, and categorize it.' },
          { icon: CloudUpload, title: '3. Export to YNAB', body: 'Review and send the formatted transaction directly to your budget.' }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex flex-col items-center rounded-xl border border-surface-variant bg-surface-container-low p-6 text-center shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-surface-container-highest text-primary">
                <Icon size={24} />
              </div>
              <h3 className="mb-2 font-headline-md text-headline-md text-on-surface">{item.title}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">{item.body}</p>
            </div>
          );
        })}
      </div>

      <div
        className={[
          'flex w-full max-w-3xl cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-12 text-center shadow-lg transition-colors',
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
        <CloudUpload className="mb-4 text-outline" size={64} />
        <h2 className="mb-2 font-headline-md text-headline-md text-on-surface">Drag & Drop Receipt Image</h2>
        <p className="mb-6 font-body-md text-body-md text-on-surface-variant">Supports JPEG, PNG up to 10MB</p>
        <input ref={inputRef} className="hidden" type="file" accept="application/pdf,image/jpeg,image/png" multiple onChange={handleChange} />
        <button
          className="rounded-lg bg-primary-container px-8 py-3 font-label-md text-label-md text-on-primary-container shadow-md transition-colors hover:bg-primary disabled:cursor-not-allowed disabled:opacity-70"
          disabled={isParsing}
          type="button"
        >
          {isParsing ? 'Processing...' : 'Upload Transaction Image'}
        </button>
      </div>
    </section>
  );
}
