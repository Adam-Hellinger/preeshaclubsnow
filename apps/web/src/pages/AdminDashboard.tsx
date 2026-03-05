import { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { useAppSelector } from '../store/hooks';
import { GET_PENDING_INSTITUTIONS } from '../graphql/queries/institutions';
import { APPROVE_INSTITUTION, REJECT_INSTITUTION } from '../graphql/mutations/institutions';

const AdminDashboard = () => {
  const { user } = useAppSelector((state) => state.auth);
  const { data, loading, refetch } = useQuery(GET_PENDING_INSTITUTIONS);
  const [approveInstitution] = useMutation(APPROVE_INSTITUTION);
  const [rejectInstitution] = useMutation(REJECT_INSTITUTION);
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  if (user?.role !== 'SUPER_ADMIN') {
    return (
      <div className="container-app py-12 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
        <p className="text-gray-600">You must be a Super Admin to access this page.</p>
      </div>
    );
  }

  const pendingInstitutions = data?.pendingInstitutions || [];

  const handleApprove = async (id: string) => {
    setActionLoading(id);
    try {
      await approveInstitution({ variables: { id } });
      await refetch();
    } catch (err: any) {
      alert(err.message || 'Failed to approve');
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (id: string) => {
    if (!rejectReason.trim()) return;
    setActionLoading(id);
    try {
      await rejectInstitution({ variables: { id, reason: rejectReason } });
      setRejectingId(null);
      setRejectReason('');
      await refetch();
    } catch (err: any) {
      alert(err.message || 'Failed to reject');
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="container-app py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Review and manage pending institution requests.</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="font-semibold text-gray-900">
              Pending Institutions ({pendingInstitutions.length})
            </h2>
          </div>

          {loading ? (
            <div className="px-6 py-12 text-center text-gray-500">Loading...</div>
          ) : pendingInstitutions.length === 0 ? (
            <div className="px-6 py-12 text-center text-gray-500">
              <svg className="w-12 h-12 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p>No pending institution requests</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {pendingInstitutions.map((inst: any) => (
                <div key={inst.id} className="px-6 py-5">
                  <div className="flex items-start gap-4">
                    {inst.logo ? (
                      <img src={inst.logo} alt="" className="w-14 h-14 rounded-lg object-cover flex-shrink-0" />
                    ) : (
                      <div className="w-14 h-14 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-lg font-bold text-primary-600">{inst.name[0]}</span>
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-gray-900">{inst.name}</h3>
                      <p className="text-sm text-gray-500 mb-1">
                        Slug: <span className="font-mono">{inst.slug}</span>
                        {inst.domain && <> &middot; Domain: {inst.domain}</>}
                      </p>
                      <p className="text-sm text-gray-600 line-clamp-2 mb-2">{inst.description}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        {inst.createdBy && (
                          <span>
                            Created by: {inst.createdBy.firstName} {inst.createdBy.lastName} ({inst.createdBy.email})
                          </span>
                        )}
                        <span>Submitted: {new Date(inst.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>

                  {rejectingId === inst.id ? (
                    <div className="mt-4 ml-18 p-4 bg-red-50 border border-red-200 rounded-lg">
                      <label className="block text-sm font-medium text-red-700 mb-2">Rejection Reason</label>
                      <textarea
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                        className="w-full px-3 py-2 border border-red-300 rounded-lg text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        rows={2}
                        placeholder="Explain why this institution is being rejected..."
                      />
                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={() => handleReject(inst.id)}
                          disabled={!rejectReason.trim() || actionLoading === inst.id}
                          className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg font-medium hover:bg-red-700 transition-colors disabled:opacity-50"
                        >
                          {actionLoading === inst.id ? 'Rejecting...' : 'Confirm Reject'}
                        </button>
                        <button
                          onClick={() => { setRejectingId(null); setRejectReason(''); }}
                          className="px-4 py-2 border border-gray-300 text-gray-700 text-sm rounded-lg font-medium hover:bg-gray-50 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 flex gap-2 justify-end">
                      <button
                        onClick={() => setRejectingId(inst.id)}
                        className="px-4 py-2 border border-red-300 text-red-700 text-sm rounded-lg font-medium hover:bg-red-50 transition-colors"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => handleApprove(inst.id)}
                        disabled={actionLoading === inst.id}
                        className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg font-medium hover:bg-green-700 transition-colors disabled:opacity-50"
                      >
                        {actionLoading === inst.id ? 'Approving...' : 'Approve'}
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
