import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import FilePreviewModal from '../components/FilePreviewModal.jsx';
import FileTable from '../components/FileTable.jsx';
import Spinner from '../components/Spinner.jsx';
import UploadDropzone from '../components/UploadDropzone.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { useDebounce } from '../hooks/useDebounce.js';
import { fileService } from '../services/fileService.js';

export default function Files() {
  const location = useLocation();
  const toast = useToast();
  const [files, setFiles] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [search, setSearch] = useState(location.state?.search || '');
  const [sortBy, setSortBy] = useState('uploadedAt');
  const [order, setOrder] = useState('desc');
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [previewFile, setPreviewFile] = useState(null);
  const debouncedSearch = useDebounce(search);

  const loadFiles = async (page = pagination.page) => {
    setLoading(true);
    try {
      const data = await fileService.listFiles({ page, limit: 10, search: debouncedSearch, sortBy, order });
      setFiles(data.files);
      setPagination(data.pagination);
    } catch (error) {
      toast.error(error.friendlyMessage || 'Could not load files');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFiles(1);
  }, [debouncedSearch, sortBy, order]);

  const upload = async (selectedFiles) => {
    setUploading(true);
    setProgress(0);
    try {
      const data = await fileService.uploadFiles(selectedFiles, (event) => {
        const nextProgress = Math.round((event.loaded * 100) / (event.total || 1));
        setProgress(nextProgress);
      });
      toast.success(`${data.files.length} file${data.files.length === 1 ? '' : 's'} uploaded`);
      await loadFiles(1);
    } catch (error) {
      toast.error(error.friendlyMessage || 'Upload failed');
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  const rename = async (file) => {
    const fileName = window.prompt('Rename file', file.fileName);
    if (!fileName || fileName === file.fileName) return;

    try {
      await fileService.renameFile(file.id, fileName);
      toast.success('File renamed');
      await loadFiles();
    } catch (error) {
      toast.error(error.friendlyMessage || 'Rename failed');
    }
  };

  const remove = async (file) => {
    const confirmed = window.confirm(`Delete "${file.fileName}"?`);
    if (!confirmed) return;

    try {
      await fileService.deleteFile(file.id);
      toast.success('File deleted');
      await loadFiles();
    } catch (error) {
      toast.error(error.friendlyMessage || 'Delete failed');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Files</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Upload, preview, search, sort, rename, download, and delete your files.</p>
      </div>

      <UploadDropzone onUpload={upload} uploading={uploading} progress={progress} />

      <section className="space-y-4">
        <div className="grid gap-3 md:grid-cols-[1fr_180px_140px]">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search files"
              className="w-full rounded-md border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 dark:border-slate-700 dark:bg-slate-900 dark:focus:ring-teal-950"
            />
          </label>
          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 dark:border-slate-700 dark:bg-slate-900"
          >
            <option value="uploadedAt">Uploaded</option>
            <option value="originalName">Name</option>
            <option value="size">Size</option>
            <option value="format">Type</option>
          </select>
          <select
            value={order}
            onChange={(event) => setOrder(event.target.value)}
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 dark:border-slate-700 dark:bg-slate-900"
          >
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </div>

        {loading ? (
          <Spinner label="Loading files" />
        ) : (
          <FileTable files={files} onPreview={setPreviewFile} onRename={rename} onDelete={remove} />
        )}

        <div className="flex flex-col justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm dark:border-slate-800 dark:bg-slate-950 sm:flex-row sm:items-center">
          <span className="text-slate-500">Page {pagination.page} of {pagination.pages} | {pagination.total} files</span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={pagination.page <= 1}
              onClick={() => loadFiles(pagination.page - 1)}
              className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 font-semibold disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </button>
            <button
              type="button"
              disabled={pagination.page >= pagination.pages}
              onClick={() => loadFiles(pagination.page + 1)}
              className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 font-semibold disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <FilePreviewModal file={previewFile} onClose={() => setPreviewFile(null)} />
    </div>
  );
}
