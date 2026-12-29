import React, { useEffect, useState } from 'react';
import { assistanceService } from '../../services/api/assistanceService';

function Photo({ jobId, kind }) {
  const [src, setSrc] = useState(null);

  useEffect(() => {
    let url;
    let gone = false;
    assistanceService.getPhoto(jobId, kind).then((blob) => {
      if (gone) return;
      url = URL.createObjectURL(blob);
      setSrc(url);
    }).catch(() => {});
    return () => {
      gone = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [jobId, kind]);

  const label = kind === 'BEFORE' ? 'Before repair' : 'After repair';
  return (
    <figure className="space-y-1">
      {src ? <img src={src} alt={label} className="w-full h-32 object-cover rounded-xl border border-slate-800" />
           : <div className="h-32 rounded-xl bg-road-950 border border-slate-800" />}
      <figcaption className="text-[11px] text-slate-400">{label}</figcaption>
    </figure>
  );
}

export function JobPhotos({ job }) {
  if (!job.photo_kinds?.length) return null;
  return (
    <div className="grid grid-cols-2 gap-3">
      {['BEFORE', 'AFTER'].filter((k) => job.photo_kinds.includes(k)).map((kind) => (
        <Photo key={kind} jobId={job.id} kind={kind} />
      ))}
    </div>
  );
}
