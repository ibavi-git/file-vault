import { Download, X } from 'lucide-react';
import FileIcon from './FileIcon.jsx';
import { fileService } from '../services/fileService.js';
import { formatBytes, formatDate } from '../utils/formatters.js';

export default function FilePreviewModal({ file, onClose }) {
  if (!file) return null;

  const preview = () => {
    if (file.resourceType === 'image') {
      return <img src={file.url} alt={file.fileName} className="max-h-[62vh] w-full rounded-md object-contain" />;
    }
    if (file.resourceType === 'video') {
      return <video src={file.url} className="max-h-[62vh] w-full rounded-md" controls />;
    }
    if (file.format === 'pdf') {
      return <iframe title={file.fileName} src={file.url} className="h-[62vh] w-full rounded-md border border-slate-200 dark:border-slate-800" />;
    }
    if (['txt', 'csv'].includes(file.format)) {
      return <iframe title={file.fileName} src={file.url} className="h-[50vh] w-full rounded-md border border-slate-200 bg-white dark:border-slate-800" />;
    }
    return (
      <div className="flex min-h-64 flex-col items-center justify-center rounded-md bg-slate-50 text-slate-500 dark:bg-slate-900 dark:text-slate-400">
        <FileIcon file={file} className="h-14 w-14" />
        <p className="mt-3 text-sm font-medium">Preview unavailable</p>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/60 p-4">
      <div className="max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-lg bg-white shadow-panel dark:bg-slate-950">
        <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="rounded-md bg-amber-100 p-2 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
            <FileIcon file={file} />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-base font-semibold text-slate-950 dark:text-white">{file.fileName}</h2>
            <p className="text-xs text-slate-500">{formatBytes(file.size)} | {formatDate(file.uploadedAt)}</p>
          </div>
          <a
            href={fileService.downloadUrl(file.id)}
            className="rounded-md p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900"
            aria-label={`Download ${file.fileName}`}
          >
            <Download className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900"
            aria-label="Close preview"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="overflow-auto p-5">{preview()}</div>
      </div>
    </div>
  );
}
