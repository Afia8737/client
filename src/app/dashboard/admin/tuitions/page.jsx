import DataList from '@/components/DataList';

export default function Page() {
  return (
    <DataList
      title="Tuition moderation"
      endpoint="/api/admin/tuitions"
      columns={[
        { key: 'title', label: 'Title' },
        { key: 'tutorName', label: 'Tutor' },
        { key: 'subject', label: 'Subject' },
        { key: 'approvalStatus', label: 'Status' },
      ]}
      actions={[
        { label: 'Approve', path: '/api/admin/tuitions/:_id/approve' },
        { label: 'Reject', path: '/api/admin/tuitions/:_id/reject' },
      ]}
    />
  );
}
