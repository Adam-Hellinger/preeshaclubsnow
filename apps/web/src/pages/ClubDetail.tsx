import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { GET_CLUB } from '../graphql/queries/clubs';
import { REQUEST_TO_JOIN_CLUB, LEAVE_CLUB, JOIN_CLUB_BY_INVITE_CODE } from '../graphql/mutations/clubs';
import { useAppSelector } from '../store/hooks';

const VISIBILITY_LABELS: Record<string, string> = {
  PUBLIC_OPEN: 'Public — Open',
  PUBLIC_REQUEST: 'Public — Request to Join',
  RESTRICTED: 'Restricted',
  PRIVATE: 'Private — Invite Only',
};

const ClubDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const [inviteCodeInput, setInviteCodeInput] = useState('');
  const [inviteError, setInviteError] = useState('');
  const [actionError, setActionError] = useState('');
  const [showLeaveConfirm, setShowLeaveConfirm] = useState(false);

  const { data, loading, error, refetch } = useQuery(GET_CLUB, {
    variables: { id },
    skip: !id,
    fetchPolicy: 'cache-and-network',
  });

  const [requestToJoin, { loading: joining }] = useMutation(REQUEST_TO_JOIN_CLUB);
  const [leaveClub, { loading: leaving }] = useMutation(LEAVE_CLUB);
  const [joinByInvite, { loading: joiningByInvite }] = useMutation(JOIN_CLUB_BY_INVITE_CODE);

  if (loading && !data) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (error || !data?.club) {
    return (
      <div className="container-app py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Club not found</h2>
        {error && (
          <p className="text-sm text-gray-500 mb-4 max-w-md mx-auto">{error.message}</p>
        )}
        <Link to="/clubs" className="link">← Back to Clubs</Link>
      </div>
    );
  }

  const club = data.club;
  const visibility = club.visibility || 'PUBLIC_REQUEST';
  const myMembership = club.members?.find((m: any) => m.user.id === user?.id);
  const isMember = myMembership?.status === 'APPROVED';
  const isPending = myMembership?.status === 'PENDING';
  const isLeader = myMembership && ['PRESIDENT', 'OFFICER'].includes(myMembership.role) && isMember;
  const isRestricted = visibility === 'RESTRICTED' && !isMember;
  const isPrivate = visibility === 'PRIVATE';

  const handleJoin = async () => {
    setActionError('');
    try {
      await requestToJoin({ variables: { clubId: id } });
      await refetch();
    } catch (err: any) {
      setActionError(err.message || 'Failed to join club');
    }
  };

  const handleLeave = async () => {
    setActionError('');
    setShowLeaveConfirm(false);
    try {
      await leaveClub({ variables: { clubId: id } });
      await refetch();
    } catch (err: any) {
      setActionError(err.message || 'Failed to leave club');
    }
  };

  const extractInviteCode = (input: string): string => {
    const trimmed = input.trim();
    const match = trimmed.match(/\/join\/([a-zA-Z0-9-]+)\/?$/);
    if (match) return match[1];
    return trimmed;
  };

  const handleInviteJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    setInviteError('');
    const code = extractInviteCode(inviteCodeInput);
    if (!code) return;
    try {
      await joinByInvite({ variables: { inviteCode: code } });
      await refetch();
    } catch (err: any) {
      setInviteError(err.message || 'Invalid invite code');
    }
  };

  const joinButton = () => {
    if (!isAuthenticated) {
      return <Link to="/login" className="btn btn-primary">Login to Join</Link>;
    }

    if (isMember) {
      return (
        <button
          onClick={() => setShowLeaveConfirm(true)}
          disabled={leaving}
          className="btn btn-outline"
        >
          {leaving ? 'Leaving...' : 'Leave Club'}
        </button>
      );
    }

    if (isPending) {
      return (
        <div className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg font-medium">
          Request Pending
        </div>
      );
    }

    if (isPrivate) return null;

    if (visibility === 'PUBLIC_OPEN') {
      return (
        <button onClick={handleJoin} disabled={joining} className="btn btn-primary">
          {joining ? 'Joining...' : 'Join Club'}
        </button>
      );
    }

    return (
      <button onClick={handleJoin} disabled={joining} className="btn btn-primary">
        {joining ? 'Requesting...' : 'Request to Join'}
      </button>
    );
  };

  return (
    <div className="py-8">
      <div className="container-app">
        <Link to="/clubs" className="link text-sm mb-4 inline-block">← Back to Clubs</Link>

        {/* Action Error */}
        {actionError && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm text-red-800">{actionError}</p>
            </div>
            <button onClick={() => setActionError('')} className="text-red-400 hover:text-red-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        {/* Hero */}
        <div className="card overflow-hidden mb-8">
          <div className="h-64 bg-gray-200 -m-4 mb-4">
            <img
              src={club.image || '/placeholder-club.jpg'}
              alt={club.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <h1 className="text-3xl font-display font-bold">{club.name}</h1>
                <span className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                  {club.category}
                </span>
                <span className={`px-3 py-1 text-sm rounded-full ${
                  visibility === 'PUBLIC_OPEN' ? 'bg-green-100 text-green-700' :
                  visibility === 'PUBLIC_REQUEST' ? 'bg-blue-100 text-blue-700' :
                  visibility === 'RESTRICTED' ? 'bg-amber-100 text-amber-700' :
                  'bg-gray-200 text-gray-700'
                }`}>
                  {VISIBILITY_LABELS[visibility]}
                </span>
              </div>
              <p className="text-gray-600">{club.description}</p>
              {club.institution && (
                <Link to={`/institutions/${club.institution.slug}`} className="text-sm text-primary-600 hover:underline mt-1 inline-block">
                  {club.institution.name}
                </Link>
              )}
            </div>
            <div className="flex gap-3 flex-shrink-0">
              {isLeader && (
                <Link to={`/clubs/${id}/edit`} className="btn btn-primary">Edit Club</Link>
              )}
              {joinButton()}
            </div>
          </div>
        </div>

        {/* Invite Code Join (for Private clubs when not a member) */}
        {isPrivate && !isMember && isAuthenticated && (
          <div className="card mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-900">This is a private club</h3>
                <p className="text-sm text-gray-500">Enter an invite code or paste an invite link to join</p>
              </div>
            </div>
            <form onSubmit={handleInviteJoin} className="flex gap-3">
              <input
                type="text"
                value={inviteCodeInput}
                onChange={(e) => { setInviteCodeInput(e.target.value); setInviteError(''); }}
                placeholder="Invite code or link..."
                className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
              <button
                type="submit"
                disabled={joiningByInvite || !inviteCodeInput.trim()}
                className="btn btn-primary"
              >
                {joiningByInvite ? 'Joining...' : 'Join'}
              </button>
            </form>
            {inviteError && (
              <p className="text-sm text-red-600 mt-2">{inviteError}</p>
            )}
          </div>
        )}

        {/* Restricted notice */}
        {isRestricted && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 flex items-center gap-3">
            <svg className="w-5 h-5 text-amber-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm text-amber-800">
              This is a restricted club. Join to see announcements, members, and all events.
            </p>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Details */}
            <div className="card">
              <h2 className="text-xl font-bold mb-4">Club Details</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {club.meetingTime && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Meeting Time</p>
                      <p className="font-medium">{club.meetingTime}</p>
                    </div>
                  </div>
                )}
                {club.meetingLocation && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Location</p>
                      <p className="font-medium">{club.meetingLocation}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Announcements — hidden for restricted non-members */}
            {!isRestricted && (
              <div className="card">
                <h2 className="text-xl font-bold mb-4">Recent Announcements</h2>
                {club.announcements?.length > 0 ? (
                  <div className="space-y-4">
                    {club.announcements.slice(0, 3).map((announcement: any) => (
                      <div key={announcement.id} className="border-b border-gray-100 pb-4 last:border-0">
                        <div className="flex items-center gap-2 mb-2">
                          {announcement.pinned && (
                            <span className="px-2 py-0.5 bg-primary-100 text-primary-600 text-xs rounded-full">
                              Pinned
                            </span>
                          )}
                          <span className="text-sm text-gray-500">
                            {new Date(announcement.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <h3 className="font-medium mb-1">{announcement.title}</h3>
                        <p className="text-gray-600 text-sm line-clamp-2">{announcement.content}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No announcements yet</p>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Members — hidden for restricted non-members */}
            {!isRestricted ? (
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold">Members</h2>
                  <span className="text-gray-500 text-sm">{club.memberCount} total</span>
                </div>
                <div className="space-y-3">
                  {club.members?.filter((m: any) => m.status === 'APPROVED').slice(0, 5).map((member: any) => (
                    <div key={member.id} className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        {member.user.avatar ? (
                          <img src={member.user.avatar} alt={member.user.fullName} className="w-full h-full rounded-full object-cover" />
                        ) : (
                          <span className="text-gray-500 font-medium">{member.user.firstName[0]}</span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{member.user.fullName}</p>
                        <p className="text-sm text-gray-500 capitalize">{member.role.toLowerCase()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="card">
                <h2 className="text-xl font-bold mb-2">Members</h2>
                <p className="text-gray-500 text-sm">Join this club to see the member list.</p>
              </div>
            )}

            {/* Upcoming Events */}
            <div className="card">
              <h2 className="text-xl font-bold mb-4">Upcoming Events</h2>
              {club.events?.length > 0 ? (
                <div className="space-y-3">
                  {club.events.slice(0, 3).map((event: any) => (
                    <div key={event.id} className="p-3 bg-gray-50 rounded-lg">
                      <h3 className="font-medium mb-1">{event.title}</h3>
                      <p className="text-sm text-gray-500">
                        {new Date(event.startDate).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No upcoming events</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Leave Confirmation Modal */}
      {showLeaveConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Leave {club.name}?</h3>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-6">
              You'll lose access to club announcements, events, and chat. You can request to rejoin later.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowLeaveConfirm(false)}
                className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleLeave}
                disabled={leaving}
                className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                {leaving ? 'Leaving...' : 'Leave Club'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClubDetail;
