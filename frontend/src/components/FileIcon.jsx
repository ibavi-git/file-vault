import {
  Archive,
  File,
  FileAudio,
  FileImage,
  FileJson,
  FileSpreadsheet,
  FileText,
  FileVideo,
  Presentation,
  Table
} from 'lucide-react';

export default function FileIcon({ file, className = 'h-5 w-5' }) {
  const format = file?.format?.toLowerCase();
  const type = file?.resourceType;

  if (type === 'image') return <FileImage className={className} />;
  if (type === 'video') return <FileVideo className={className} />;
  if (['mp3', 'wav', 'mpeg'].includes(format)) return <FileAudio className={className} />;
  if (['pdf', 'txt', 'doc', 'docx'].includes(format)) return <FileText className={className} />;
  if (['xls', 'xlsx'].includes(format)) return <FileSpreadsheet className={className} />;
  if (['csv'].includes(format)) return <Table className={className} />;
  if (['ppt', 'pptx'].includes(format)) return <Presentation className={className} />;
  if (['zip', 'rar', '7z'].includes(format)) return <Archive className={className} />;
  if (['json'].includes(format)) return <FileJson className={className} />;
  return <File className={className} />;
}
