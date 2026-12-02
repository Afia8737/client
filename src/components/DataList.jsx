'use client';
//import { useEffect, useState } from 'react';
//import { api } from '@/lib/api';
//import { toast } from 'sonner';

// Turns "/api/admin/tuitions/:_id/approve" into a real URL using the row's data.
// Also still works if a client component passes a function.
function buildPath(path, row) {
  if (typeof path === 'function') return path(row);
  return path.replace(/:(\w+)/g, (_, key) => row[key] ?? '');
}

function buildBody(body, row) {
  if (typeof body === 'function') return body(row);
  return body || {};
}

export default function DataList({ title, endpoint, columns, actions = [] }) {
  const [rows, setRows] = useState([]);

  async function load() {
    try {
      const d = await api(endpoint);
      setRows(d.items || d || []);
    } catch (e) {
      toast.error(e.message);
    }
  }

  useEffect(() => {
    load();
  }, [endpoint]);

  async function act(path, method = 'PATCH', body = {}) {
    try {
      await api(path, { method, body: JSON.stringify(body) });
      toast.success('Updated');
      load();
    } catch (e) {
      toast.error(e.message);
    }
  }

  return (
    <>
      <h1 className="heading">{title}</h1>
      <div className="card mt-7 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              {columns.map((c) => (
                <th className="whitespace-nowrap p-4 font-bold" key={c.key}>{c.label}</th>
              ))}
              {actions.length > 0 && <th className="p-4">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr className="border-t" key={r._id || i}>
                {columns.map((c) => (
                  <td className="whitespace-nowrap p-4" key={c.key}>{String(r[c.key] ?? '—')}</td>
                ))}
                {actions.length > 0 && (
                  <td className="p-4">
                    <div className="flex gap-2">
                      {actions.map((a) => (
                        <button
                          key={a.label}
                          className="rounded-lg bg-teal-50 px-3 py-2 text-xs font-bold text-teal-800"
                          onClick={() =>
                            act(buildPath(a.path, r), a.method || 'PATCH', buildBody(a.body, r))
                          }
                        >
                          {a.label}
                        </button>
                      ))}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <p className="p-8 text-center text-slate-500">No records found.</p>}
      </div>
    </>
  );
}
