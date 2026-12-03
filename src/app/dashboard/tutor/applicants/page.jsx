
import DataList from '@/components/DataList';

export default function Page() {
  return (
    <DataList
      title="Manage applicants"
      endpoint="/api/applications/received"
      columns={[
        { key: 'studentName', label: 'Student' },
        { key: 'studentEmail', label: 'Email' },
        { key: 'studentPhone', label: 'Phone' },
        { key: 'tuitionTitle', label: 'Tuition' },
        { key: 'preferredSchedule', label: 'Schedule' },
        { key: 'status', label: 'Status' }
      ]}
      actions={[
        {
          label: 'Accept',
          path: '/api/applications/:_id/status',
          method: 'PATCH',
          body: { status: 'accepted' }
        },
        {
          label: 'Reject',
          path: '/api/applications/:_id/status',
          method: 'PATCH',
          body: { status: 'rejected' }
        }
      ]}
    />
  );
}

