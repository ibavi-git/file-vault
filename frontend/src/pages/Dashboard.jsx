import { HardDrive, Search, Upload, Files as FilesIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FileIcon from '../components/FileIcon.jsx';
import Spinner from '../components/Spinner.jsx';
import { useDebounce } from '../hooks/useDebounce.js';
import { fileService } from '../services/fileService.js';
import { formatBytes, formatDate } from '../utils/formatters.js';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [search, setSearch] = useState('');
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const debouncedSearch = useDebounce(search);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await fileService.getDashboardStats();
      setStats(data);
      setLoading(false);
    };
    load();
  }, []);

  useEffect(() => {
    const runSearch = async () => {
      if (!debouncedSearch) {
        setMatches([]);
        return;
      }
      const data = await fileService.listFiles({ search: debouncedSearch, limit: 5 });
      setMatches(data.files);
    };
    runSearch();
  }, [debouncedSearch]);

  if (loading) return <Spinner label="Loading dashboard" />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Your storage activity and recent uploads.</p>
        </div>
        <Link to="/files" className="inline-flex items-center justify-center gap-2 rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700">
          <Upload className="h-4 w-4" />
          Upload
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500">Storage Used</p>
            <HardDrive className="h-5 w-5 text-teal-600" />
          </div>
          <p className="mt-4 text-3xl font-bold">{formatBytes(stats.storageUsed)}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500">Total Files</p>
            <FilesIcon className="h-5 w-5 text-amber-600" />
          </div>
          <p className="mt-4 text-3xl font-bold">{stats.totalFiles}</p>
        </div>
      </div>

      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search files"
            className="w-full rounded-md border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 dark:border-slate-700 dark:bg-slate-900 dark:focus:ring-teal-950"
          />
        </label>
        {matches.length > 0 && (
          <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-900">
            {matches.map((file) => (
              <button
                key={file.id}
                type="button"
                onClick={() => navigate('/files', { state: { search: file.fileName } })}
                className="flex w-full items-center gap-3 py-3 text-left hover:text-teal-700"
              >
                <FileIcon file={file} className="h-5 w-5" />
                <span className="min-w-0 flex-1 truncate text-sm font-medium">{file.fileName}</span>
                <span className="text-xs text-slate-500">{formatBytes(file.size)}</span>
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <h2 className="text-base font-semibold">Recent Uploads</h2>
        <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-900">
          {stats.recentUploads.length ? stats.recentUploads.map((file) => (
            <div key={file.id} className="flex items-center gap-3 py-3">
              <div className="rounded-md bg-amber-50 p-2 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                <FileIcon file={file} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{file.fileName}</p>
                <p className="text-xs text-slate-500">{formatDate(file.uploadedAt)}</p>
              </div>
              <span className="text-xs font-semibold text-slate-500">{formatBytes(file.size)}</span>
            </div>
          )) : (
            <p className="py-6 text-sm text-slate-500">No uploads yet</p>
          )}
        </div>
      </section>
    </div>
  );
}
