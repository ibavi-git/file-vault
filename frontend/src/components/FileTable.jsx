import { Download, Eye, Pencil, Trash2 } from 'lucide-react';
import FileIcon from './FileIcon.jsx';
import { fileService } from '../services/fileService.js';
import { formatBytes, formatDate, isPreviewable } from '../utils/formatters.js';

export default function FileTable({ files, onPreview, onRename, onDelete }) {
  if (!files.length) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white px-6 py-12 text-center dark:border-slate-800 dark:bg-slate-950">
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200">No files found</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
          <thead className="bg-slate-50 dark:bg-slate-900">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Name</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Type</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Size</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Uploaded</th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-900">
            {files.map((file) => (
              <tr key={file.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/70">
                <td className="max-w-[280px] px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-md bg-teal-50 p-2 text-teal-700 dark:bg-teal-950 dark:text-teal-300">
                      <FileIcon file={file} />
                    </div>
                    <span className="truncate text-sm font-medium text-slate-950 dark:text-white">{file.fileName}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm uppercase text-slate-600 dark:text-slate-300">{file.format}</td>
                <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">{formatBytes(file.size)}</td>
                <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">{formatDate(file.uploadedAt)}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <button
                      type="button"
                      disabled={!isPreviewable(file)}
                      onClick={() => onPreview(file)}
                      className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-teal-700 disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-slate-800"
                      aria-label={`Preview ${file.fileName}`}
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <a
                      href={fileService.downloadUrl(file.id)}
                      className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-teal-700 dark:hover:bg-slate-800"
                      aria-label={`Download ${file.fileName}`}
                    >
                      <Download className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onRename(file)}
                      className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-amber-700 dark:hover:bg-slate-800"
                      aria-label={`Rename ${file.fileName}`}
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(file)}
                      className="rounded-md p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-950"
                      aria-label={`Delete ${file.fileName}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
