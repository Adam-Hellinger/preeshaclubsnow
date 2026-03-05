import { useState, useRef, useEffect, useCallback } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { GET_CLUB, GET_PENDING_CLUB_REQUESTS } from '../graphql/queries/clubs';
import { 
  UPDATE_CLUB, 
  APPROVE_CLUB_MEMBER, 
  REJECT_CLUB_MEMBER,
  UPDATE_CLUB_MEMBER_ROLE,
  REMOVE_CLUB_MEMBER,
  ADD_CLUB_MEDIA,
  REMOVE_CLUB_MEDIA,
  REGENERATE_CLUB_INVITE_CODE
} from '../graphql/mutations/clubs';
import { useAppSelector } from '../store/hooks';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar: string | null;
  fullName: string;
}

interface ClubMember {
  id: string;
  role: string;
  status: string;
  joinedAt: string;
  requestedAt: string;
  user: User;
}

interface ClubMedia {
  id: string;
  url: string;
  type: string;
  isPrimary: boolean;
  caption: string | null;
}

interface Club {
  id: string;
  name: string;
  description: string;
  image: string;
  logo: string | null;
  meetingTime: string | null;
  meetingLocation: string | null;
  category: string;
  visibility: string;
  inviteCode: string | null;
  memberCount: number;
  members: ClubMember[];
  media: ClubMedia[];
}

type Tab = 'details' | 'members' | 'requests' | 'media';

export default function ClubEdit() {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState<Tab>('details');
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image: '',
    logo: '',
    meetingTime: '',
    meetingLocation: '',
    category: 'OTHER',
    visibility: 'PUBLIC_REQUEST',
  });

  const { data, loading, error, refetch } = useQuery(GET_CLUB, {
    variables: { id },
    skip: !id,
    onCompleted: (data) => {
      if (data?.club) {
        setFormData({
          name: data.club.name || '',
          description: data.club.description || '',
          image: data.club.image || '',
          logo: data.club.logo || '',
          meetingTime: data.club.meetingTime || '',
          meetingLocation: data.club.meetingLocation || '',
          category: data.club.category || 'OTHER',
          visibility: data.club.visibility || 'PUBLIC_REQUEST',
        });
      }
    },
  });

  const club: Club | null = data?.club;

  const { data: pendingData, refetch: refetchPending } = useQuery(GET_PENDING_CLUB_REQUESTS, {
    variables: { clubId: id },
    skip: !id,
  });

  const [updateClub] = useMutation(UPDATE_CLUB);
  const [approveMember] = useMutation(APPROVE_CLUB_MEMBER);
  const [rejectMember] = useMutation(REJECT_CLUB_MEMBER);
  const [updateRole] = useMutation(UPDATE_CLUB_MEMBER_ROLE);
  const [removeMember] = useMutation(REMOVE_CLUB_MEMBER);
  const [addMedia] = useMutation(ADD_CLUB_MEDIA);
  const [removeMedia] = useMutation(REMOVE_CLUB_MEDIA);
  const [regenerateInviteCode] = useMutation(REGENERATE_CLUB_INVITE_CODE);

  // Check if user is a club leader
  const myMembership = club?.members.find((m) => m.user.id === user?.id);
  const isLeader = myMembership && ['PRESIDENT', 'OFFICER'].includes(myMembership.role) && myMembership.status === 'APPROVED';
  const isPresident = myMembership?.role === 'PRESIDENT';

  // Redirect if not a leader
  if (!loading && (!isAuthenticated || !isLeader)) {
    return <Navigate to={`/clubs/${id}`} replace />;
  }

  const approvedMembers = club?.members.filter((m) => m.status === 'APPROVED') || [];
  const pendingRequests = pendingData?.pendingClubRequests || [];

  const handleSave = async () => {
    if (!club) return;
    setSaving(true);
    try {
      await updateClub({
        variables: {
          id: club.id,
          input: formData,
        },
      });
      refetch();
      showToast('Changes saved successfully');
    } catch (err: any) {
      showToast(err.message || 'Failed to save changes', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleApprove = async (userId: string) => {
    if (!club) return;
    try {
      await approveMember({ variables: { clubId: club.id, userId } });
      refetch();
      refetchPending();
      showToast('Member approved');
    } catch (err: any) {
      showToast(err.message || 'Failed to approve member', 'error');
    }
  };

  const handleReject = async (userId: string) => {
    if (!club) return;
    try {
      await rejectMember({ variables: { clubId: club.id, userId } });
      refetchPending();
      showToast('Request rejected');
    } catch (err: any) {
      showToast(err.message || 'Failed to reject member', 'error');
    }
  };

  const handleRoleChange = async (userId: string, newRole: string) => {
    if (!club) return;
    try {
      await updateRole({ variables: { clubId: club.id, userId, role: newRole } });
      refetch();
      showToast('Role updated');
    } catch (err: any) {
      showToast(err.message || 'Failed to update role', 'error');
    }
  };

  const [removingMember, setRemovingMember] = useState<{ id: string; name: string } | null>(null);

  const handleRemoveMember = async () => {
    if (!club || !removingMember) return;
    try {
      await removeMember({ variables: { clubId: club.id, userId: removingMember.id } });
      refetch();
      showToast(`${removingMember.name} removed`);
    } catch (err: any) {
      showToast(err.message || 'Failed to remove member', 'error');
    } finally {
      setRemovingMember(null);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'logo' | 'gallery') => {
    const file = e.target.files?.[0];
    if (!file || !club) return;

    setUploadingImage(true);
    const formDataUpload = new FormData();
    formDataUpload.append('file', file);

    try {
      const endpoint = type === 'logo' ? '/uploads/club-logo' : '/uploads/club-media';
      const response = await fetch(`/api${endpoint}`, {
        method: 'POST',
        body: formDataUpload,
        credentials: 'include',
      });
      
      if (response.ok) {
        const result = await response.json();
        if (type === 'image') {
          setFormData(prev => ({ ...prev, image: result.url }));
        } else if (type === 'logo') {
          setFormData(prev => ({ ...prev, logo: result.url }));
        } else {
          await addMedia({
            variables: {
              clubId: club.id,
              url: result.url,
              type: 'GALLERY',
            },
          });
          refetch();
        }
      }
    } catch (err) {
      console.error('Error uploading image:', err);
    } finally {
      setUploadingImage(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleRemoveMedia = async (mediaId: string) => {
    {
      try {
        await removeMedia({ variables: { mediaId } });
        refetch();
        showToast('Image removed');
      } catch (err) {
        console.error('Error removing media:', err);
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

  if (error || !club) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Club Not Found</h2>
          <Link to="/clubs" className="text-primary-600 hover:underline">
            Browse all clubs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <Link 
                to={`/clubs/${id}`} 
                className="text-sm text-gray-500 hover:text-gray-700 mb-1 inline-flex items-center gap-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Club
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">Edit {club.name}</h1>
            </div>
            {activeTab === 'details' && (
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-6 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-8">
            <button
              onClick={() => setActiveTab('details')}
              className={`py-4 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'details'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Details
            </button>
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
              Requests
              {pendingRequests.length > 0 && (
                <span className="ml-2 bg-yellow-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {pendingRequests.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('media')}
              className={`py-4 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'media'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Photos
            </button>
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Details Tab */}
        {activeTab === 'details' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Club Name */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Club Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="ACADEMIC">Academic</option>
                  <option value="ARTS">Arts</option>
                  <option value="SPORTS">Sports</option>
                  <option value="TECHNOLOGY">Technology</option>
                  <option value="COMMUNITY">Community</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>

              {/* Visibility */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Visibility
                </label>
                <select
                  value={formData.visibility}
                  onChange={(e) => setFormData(prev => ({ ...prev, visibility: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="PUBLIC_OPEN">Public — Open (anyone can join instantly)</option>
                  <option value="PUBLIC_REQUEST">Public — Request to Join (needs approval)</option>
                  <option value="RESTRICTED">Restricted (page visible, content hidden until joined)</option>
                  <option value="PRIVATE">Private — Invite Only</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">
                  {formData.visibility === 'PUBLIC_OPEN' && 'Anyone with a verified email can see and join this club instantly.'}
                  {formData.visibility === 'PUBLIC_REQUEST' && 'Anyone can see this club. Joining requires approval from a leader.'}
                  {formData.visibility === 'RESTRICTED' && 'The club page is visible but announcements, members, and private events are hidden until approved.'}
                  {formData.visibility === 'PRIVATE' && 'This club is hidden from listings. Users need an invite code to join.'}
                </p>
              </div>

              {/* Invite Code & Link (for PRIVATE clubs) */}
              {formData.visibility === 'PRIVATE' && club?.inviteCode && (
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-gray-700">
                    Invite Code
                  </label>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 px-4 py-2 bg-gray-100 rounded-lg text-sm font-mono text-gray-900 select-all">
                      {club.inviteCode}
                    </code>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(club.inviteCode || '');
                        showToast('Invite code copied to clipboard');
                      }}
                      className="px-3 py-2 text-sm bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                      title="Copy code"
                    >
                      Copy
                    </button>
                  </div>

                  <label className="block text-sm font-medium text-gray-700">
                    Invite Link
                  </label>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 px-4 py-2 bg-gray-100 rounded-lg text-sm font-mono text-gray-900 select-all truncate">
                      {`${window.location.origin}/join/${club.inviteCode}`}
                    </code>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(`${window.location.origin}/join/${club.inviteCode}`);
                        showToast('Invite link copied to clipboard');
                      }}
                      className="px-3 py-2 text-sm bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                      title="Copy link"
                    >
                      Copy
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await regenerateInviteCode({ variables: { clubId: club.id } });
                        refetch();
                        showToast('Invite code & link regenerated');
                      } catch (err: any) {
                        showToast(err.message || 'Failed to regenerate code', 'error');
                      }
                    }}
                    className="px-4 py-2 text-sm bg-amber-100 text-amber-800 rounded-lg hover:bg-amber-200 transition-colors"
                  >
                    Regenerate Code & Link
                  </button>
                </div>
              )}

              {/* Meeting Time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Meeting Time
                </label>
                <input
                  type="text"
                  value={formData.meetingTime}
                  onChange={(e) => setFormData(prev => ({ ...prev, meetingTime: e.target.value }))}
                  placeholder="e.g., Tuesdays 3:30 PM"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              {/* Meeting Location */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Meeting Location
                </label>
                <input
                  type="text"
                  value={formData.meetingLocation}
                  onChange={(e) => setFormData(prev => ({ ...prev, meetingLocation: e.target.value }))}
                  placeholder="e.g., Room 204"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              {/* Cover Image */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cover Image
                </label>
                <div className="flex items-center gap-4">
                  {formData.image && (
                    <img
                      src={formData.image}
                      alt="Cover"
                      className="h-20 w-32 object-cover rounded-lg"
                    />
                  )}
                  <label className="cursor-pointer px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageUpload(e, 'image')}
                      disabled={uploadingImage}
                    />
                  </label>
                </div>
              </div>

              {/* Logo */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Club Logo
                </label>
                <div className="flex items-center gap-4">
                  {formData.logo && (
                    <img
                      src={formData.logo}
                      alt="Logo"
                      className="h-20 w-20 object-contain rounded-lg"
                    />
                  )}
                  <label className="cursor-pointer px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageUpload(e, 'logo')}
                      disabled={uploadingImage}
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Members Tab */}
        {activeTab === 'members' && (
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
                {approvedMembers.map((member) => (
                  <tr key={member.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 flex-shrink-0">
                          {member.user.avatar ? (
                            <img className="h-10 w-10 rounded-full object-cover" src={member.user.avatar} alt="" />
                          ) : (
                            <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                              <span className="text-primary-600 font-medium">
                                {member.user.firstName.charAt(0)}
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{member.user.fullName}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {isPresident && member.role !== 'PRESIDENT' ? (
                        <select
                          value={member.role}
                          onChange={(e) => handleRoleChange(member.user.id, e.target.value)}
                          className="text-sm border border-gray-300 rounded px-2 py-1"
                        >
                          <option value="MEMBER">Member</option>
                          <option value="OFFICER">Officer</option>
                          <option value="PRESIDENT">President</option>
                        </select>
                      ) : (
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          member.role === 'PRESIDENT' ? 'bg-purple-100 text-purple-800' :
                          member.role === 'OFFICER' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {member.role}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(member.joinedAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                      {member.role !== 'PRESIDENT' && member.user.id !== user?.id && (
                        <button
                          onClick={() => setRemovingMember({ id: member.user.id, name: member.user.fullName })}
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
          </div>
        )}

        {/* Requests Tab */}
        {activeTab === 'requests' && (
          <div>
            {pendingRequests.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm p-8 text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-gray-500">No pending requests</p>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="divide-y divide-gray-200">
                  {pendingRequests.map((request: ClubMember) => (
                    <div key={request.id} className="p-6 flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="h-12 w-12 flex-shrink-0">
                          {request.user.avatar ? (
                            <img className="h-12 w-12 rounded-full object-cover" src={request.user.avatar} alt="" />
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

        {/* Media Tab */}
        {activeTab === 'media' && (
          <div>
            <div className="mb-6">
              <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Upload Photo
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageUpload(e, 'gallery')}
                  disabled={uploadingImage}
                />
              </label>
              {uploadingImage && <span className="ml-3 text-gray-500">Uploading...</span>}
            </div>

            {club.media && club.media.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {club.media.map((media) => (
                  <div key={media.id} className="relative group">
                    <img
                      src={media.url}
                      alt={media.caption || 'Club photo'}
                      className="w-full h-40 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => handleRemoveMedia(media.id)}
                      className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                    <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-2 rounded-b-lg">
                      {media.type}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm p-8 text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-gray-500">No photos uploaded yet</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-4">
          <div
            className={`flex items-center gap-3 px-5 py-3 rounded-xl shadow-lg text-sm font-medium ${
              toast.type === 'success'
                ? 'bg-green-600 text-white'
                : 'bg-red-600 text-white'
            }`}
          >
            {toast.type === 'success' ? (
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
            {toast.message}
            <button onClick={() => setToast(null)} className="ml-1 opacity-70 hover:opacity-100">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Remove Member Confirmation Modal */}
      {removingMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7a4 4 0 11-8 0 4 4 0 018 0zM9 14a6 6 0 00-6 6v1h12v-1a6 6 0 00-6-6zM21 12h-6" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900">Remove {removingMember.name}?</h3>
            </div>
            <p className="text-sm text-gray-600 mb-6">
              They will lose access to this club and will need to request to join again.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setRemovingMember(null)}
                className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleRemoveMember}
                className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
