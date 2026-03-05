import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { GET_INSTITUTION_BY_SLUG, GET_PENDING_INSTITUTION_REQUESTS } from '../graphql/queries/institutions';
import { 
  APPROVE_INSTITUTION_MEMBER, 
  REJECT_INSTITUTION_MEMBER,
  UPDATE_INSTITUTION_MEMBER_ROLE,
  REMOVE_INSTITUTION_MEMBER
} from '../graphql/mutations/institutions';
import { useAppSelector } from '../store/hooks';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar: string | null;
}

interface InstitutionMember {
  id: string;
  role: string;
  status: string;
  requestedAt: string;
  approvedAt: string | null;
  user: User;
}

interface Institution {
  id: string;
  name: string;
  slug: string;
  description: string;
  logo: string | null;
  domain: string | null;
  isActive: boolean;
  memberCount: number;
  clubCount: number;
  members: InstitutionMember[];
}

type Tab = 'members' | 'requests' | 'settings';

export default function InstitutionAdmin() {
  const { slug } = useParams<{ slug: string }>();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState<Tab>('members');
  const [searchQuery, setSearchQuery] = useState('');

  const { data, loading, error, refetch } = useQuery(GET_INSTITUTION_BY_SLUG, {
    variables: { slug },
    skip: !slug,
  });

  const institution: Institution | null = data?.institutionBySlug;

  const { data: pendingData, refetch: refetchPending } = useQuery(GET_PENDING_INSTITUTION_REQUESTS, {
    variables: { institutionId: institution?.id },
    skip: !institution?.id,
  });

  const [approveMember] = useMutation(APPROVE_INSTITUTION_MEMBER);
  const [rejectMember] = useMutation(REJECT_INSTITUTION_MEMBER);
  const [updateRole] = useMutation(UPDATE_INSTITUTION_MEMBER_ROLE);
  const [removeMember] = useMutation(REMOVE_INSTITUTION_MEMBER);

  // Check admin status
  const myMembership = institution?.members.find((m) => m.user.id === user?.id);
  const isAdmin = myMembership && ['ADMIN', 'OWNER'].includes(myMembership.role) && myMembership.status === 'APPROVED';
  const isOwner = myMembership?.role === 'OWNER';

  // Redirect if not admin
  if (!loading && (!isAuthenticated || !isAdmin)) {
    return <Navigate to={`/institutions/${slug}`} replace />;
  }

  const approvedMembers = institution?.members.filter((m) => m.status === 'APPROVED') || [];
  const pendingRequests = pendingData?.pendingInstitutionRequests || [];

  const filteredMembers = approvedMembers.filter((member) =>
    `${member.user.firstName} ${member.user.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleApprove = async (userId: string) => {
    if (!institution) return;
    try {
      await approveMember({
        variables: { institutionId: institution.id, userId },
      });
      refetch();
      refetchPending();
    } catch (err) {
      console.error('Error approving member:', err);
    }
  };

  const handleReject = async (userId: string) => {
    if (!institution) return;
    try {
      await rejectMember({
        variables: { institutionId: institution.id, userId },
      });
      refetchPending();
    } catch (err) {
      console.error('Error rejecting member:', err);
    }
  };

  const handleRoleChange = async (userId: string, newRole: string) => {
    if (!institution) return;
    try {
      await updateRole({
        variables: { institutionId: institution.id, userId, role: newRole },
      });
      refetch();
    } catch (err) {
      console.error('Error updating role:', err);
    }
  };

  const handleRemove = async (userId: string, userName: string) => {
    if (!institution) return;
    if (window.confirm(`Are you sure you want to remove ${userName} from this institution?`)) {
      try {
        await removeMember({
          variables: { institutionId: institution.id, userId },
        });
        refetch();
      } catch (err) {
        console.error('Error removing member:', err);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error || !institution) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Institution Not Found</h2>
          <Link to="/institutions" className="text-primary-600 hover:underline">
            Browse all institutions
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <Link 
                to={`/institutions/${slug}`} 
                className="text-sm text-gray-500 hover:text-gray-700 mb-1 inline-flex items-center gap-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Institution
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">{institution.name} - Admin Dashboard</h1>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-8">
            <button
              onClick={() => setActiveTab('members')}
              className={`py-4 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'members'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Members ({approvedMembers.length})
            </button>
            <button
              onClick={() => setActiveTab('requests')}
              className={`py-4 border-b-2 font-medium text-sm transition-colors relative ${
                activeTab === 'requests'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Pending Requests
              {pendingRequests.length > 0 && (
                <span className="ml-2 bg-yellow-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {pendingRequests.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`py-4 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'settings'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Settings
            </button>
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Members Tab */}
        {activeTab === 'members' && (
          <div>
            {/* Search */}
            <div className="mb-6">
              <input
                type="text"
                placeholder="Search members..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Members Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Member
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Role
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Joined
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredMembers.map((member) => (
                    <tr key={member.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-10 w-10 flex-shrink-0">
                            {member.user.avatar ? (
                              <img
                                className="h-10 w-10 rounded-full object-cover"
                                src={member.user.avatar}
                                alt=""
                              />
                            ) : (
                              <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                                <span className="text-primary-600 font-medium">
                                  {member.user.firstName.charAt(0)}
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {member.user.firstName} {member.user.lastName}
                            </div>
                            <div className="text-sm text-gray-500">{member.user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {isOwner && member.role !== 'OWNER' ? (
                          <select
                            value={member.role}
                            onChange={(e) => handleRoleChange(member.user.id, e.target.value)}
                            className="text-sm border border-gray-300 rounded px-2 py-1"
                          >
                            <option value="MEMBER">Member</option>
                            <option value="MODERATOR">Moderator</option>
                            <option value="ADMIN">Admin</option>
                          </select>
                        ) : (
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            member.role === 'OWNER' ? 'bg-purple-100 text-purple-800' :
                            member.role === 'ADMIN' ? 'bg-red-100 text-red-800' :
                            member.role === 'MODERATOR' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {member.role}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(member.approvedAt || member.requestedAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                        {member.role !== 'OWNER' && member.user.id !== user?.id && (
                          <button
                            onClick={() => handleRemove(member.user.id, `${member.user.firstName} ${member.user.lastName}`)}
                            className="text-red-600 hover:text-red-900"
                          >
                            Remove
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredMembers.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No members found
                </div>
              )}
            </div>
          </div>
        )}

        {/* Requests Tab */}
        {activeTab === 'requests' && (
          <div>
            {pendingRequests.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm p-8 text-center">
                <svg
                  className="mx-auto h-12 w-12 text-gray-400 mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <p className="text-gray-500">No pending requests</p>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="divide-y divide-gray-200">
                  {pendingRequests.map((request: InstitutionMember) => (
                    <div key={request.id} className="p-6 flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="h-12 w-12 flex-shrink-0">
                          {request.user.avatar ? (
                            <img
                              className="h-12 w-12 rounded-full object-cover"
                              src={request.user.avatar}
                              alt=""
                            />
                          ) : (
                            <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center">
                              <span className="text-primary-600 font-medium text-lg">
                                {request.user.firstName.charAt(0)}
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="ml-4">
                          <div className="font-medium text-gray-900">
                            {request.user.firstName} {request.user.lastName}
                          </div>
                          <div className="text-sm text-gray-500">{request.user.email}</div>
                          <div className="text-xs text-gray-400">
                            Requested {new Date(request.requestedAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApprove(request.user.id)}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleReject(request.user.id)}
                          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Institution Settings</h3>
            <p className="text-gray-600 mb-6">
              Settings coming soon. You'll be able to update institution details, logo, and more.
            </p>
            
            <div className="border-t pt-6">
              <h4 className="text-md font-medium text-gray-900 mb-2">Institution Info</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Name:</span>
                  <span className="ml-2 text-gray-900">{institution.name}</span>
                </div>
                <div>
                  <span className="text-gray-500">Slug:</span>
                  <span className="ml-2 text-gray-900">{institution.slug}</span>
                </div>
                <div>
                  <span className="text-gray-500">Domain:</span>
                  <span className="ml-2 text-gray-900">{institution.domain || 'Not set'}</span>
                </div>
                <div>
                  <span className="text-gray-500">Status:</span>
                  <span className={`ml-2 ${institution.isActive ? 'text-green-600' : 'text-red-600'}`}>
                    {institution.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
