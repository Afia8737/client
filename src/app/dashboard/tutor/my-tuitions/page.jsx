"use client";

import DataList from '@/components/DataList';

export default function Page() {
  return (
    <DataList
      title="My created tuitions"
      endpoint="/api/tuitions/mine"
      columns={[
        { key: 'title', label: 'Title' },
        { key: 'subject', label: 'Subject' },
        { key: 'approvalStatus', label: 'Review status' },
        { key: 'isActive', label: 'Active' }
      ]}
      actions={[
        {
          label: 'Toggle active',
          path: r => `/api/tuitions/${r._id}`,
          body: r => ({ isActive: !r.isActive })
        },
        {
          label: 'Delete',
          path: r => `/api/tuitions/${r._id}`,
          method: 'DELETE'
        }
      ]}
    />
  );
}