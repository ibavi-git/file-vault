import { UploadCloud, X } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import { formatBytes } from '../utils/formatters.js';

export default function UploadDropzone({ onUpload, uploading, progress }) {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef(null);

  const addFiles = useCallback((fileList) => {
    setSelectedFiles((current) => [...current, ...Array.from(fileList)]);
  }, []);

  const handleSubmit = async () => {
    if (!selectedFiles.length) return;
    await onUpload(selectedFiles);
    setSelectedFiles([]);
  };

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950">
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragActive(false);
          addFiles(event.dataTransfer.files);
        }}
        className={`flex min-h-40 flex-col items-center justify-center rounded-lg border-2 border-dashed px-4 py-8 text-center transition ${
          dragActive
            ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/40'
            : 'border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-900'
        }`}
      >
        <UploadCloud className="h-10 w-10 text-teal-600" />
        <p className="mt-3 text-base font-semibold text-slate-950 dark:text-white">Drop files here</p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">PDFs, documents, images, media, archives, and text files</p>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-4 rounded-md bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
        >
          Select files
        </button>
        <input ref={inputRef} type="file" multiple className="hidden" onChange={(event) => addFiles(event.target.files)} />
      </div>

      {selectedFiles.length > 0 && (
        <div className="mt-4 space-y-3">
          <div className="grid gap-2 sm:grid-cols-2">
            {selectedFiles.map((file, index) => (
              <div key={`${file.name}-${index}`} className="flex items-center gap-3 rounded-md border border-slate-200 px-3 py-2 dark:border-slate-800">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-950 dark:text-white">{file.name}</p>
                  <p className="text-xs text-slate-500">{formatBytes(file.size)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedFiles((current) => current.filter((_, itemIndex) => itemIndex !== index))}
                  className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-rose-600 dark:hover:bg-slate-900"
                  aria-label={`Remove ${file.name}`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
          {uploading && (
            <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div className="h-full bg-teal-600 transition-all" style={{ width: `${progress}%` }} />
            </div>
          )}
          <button
            type="button"
            disabled={uploading}
            onClick={handleSubmit}
            className="rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {uploading ? 'Uploading...' : `Upload ${selectedFiles.length} file${selectedFiles.length === 1 ? '' : 's'}`}
          </button>
        </div>
      )}
    </section>
  );
}
