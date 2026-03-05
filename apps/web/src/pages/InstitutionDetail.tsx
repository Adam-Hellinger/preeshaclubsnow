import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { GET_INSTITUTION_BY_SLUG } from '../graphql/queries/institutions';
import { GET_PENDING_CLUBS_FOR_INSTITUTION } from '../graphql/queries/clubs';
import { REQUEST_TO_JOIN_INSTITUTION, LEAVE_INSTITUTION, UPDATE_INSTITUTION } from '../graphql/mutations/institutions';
import { APPROVE_CLUB, REJECT_CLUB } from '../graphql/mutations/clubs';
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

interface Club {
  id: string;
  name: string;
  description: string;
  image: string;
  category: string;
  memberCount: number;
}

interface Institution {
  id: string;
  name: string;
  slug: string;
  description: string;
  logo: string | null;
  domain: string | null;
  isActive: boolean;
  restrictClubsToMembers: boolean;
  memberCount: number;
  clubCount: number;
  members: InstitutionMember[];
  clubs: Club[];
}

export default function InstitutionDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');

  const { data, loading, error } = useQuery(GET_INSTITUTION_BY_SLUG, {
    variables: { slug },
    skip: !slug,
  });

  const [requestToJoin, { loading: requesting }] = useMutation(REQUEST_TO_JOIN_INSTITUTION, {
    refetchQueries: [{ query: GET_INSTITUTION_BY_SLUG, variables: { slug } }],
  });

  const [leaveInstitution, { loading: leaving }] = useMutation(LEAVE_INSTITUTION, {
    refetchQueries: [{ query: GET_INSTITUTION_BY_SLUG, variables: { slug } }],
  });

  const [updateInstitution] = useMutation(UPDATE_INSTITUTION, {
    refetchQueries: [{ query: GET_INSTITUTION_BY_SLUG, variables: { slug } }],
  });

  const institution: Institution | null = data?.institutionBySlug;

  const { data: pendingClubsData, refetch: refetchPendingClubs } = useQuery(GET_PENDING_CLUBS_FOR_INSTITUTION, {
    variables: { institutionId: institution?.id },
    skip: !institution?.id,
  });

  const [approveClub] = useMutation(APPROVE_CLUB, {
    refetchQueries: [{ query: GET_INSTITUTION_BY_SLUG, variables: { slug } }],
    onCompleted: () => refetchPendingClubs(),
  });

  const [rejectClub] = useMutation(REJECT_CLUB, {
    onCompleted: () => refetchPendingClubs(),
  });

  const pendingClubs = pendingClubsData?.pendingClubsForInstitution || [];
  
  // Check if current user is a member
  const myMembership = institution?.members.find((m) => m.user.id === user?.id);
  const isMember = myMembership?.status === 'APPROVED';
  const isPending = myMembership?.status === 'PENDING';
  const isAdmin = myMembership && ['ADMIN', 'OWNER'].includes(myMembership.role) && isMember;

  // Get unique categories
  const categories = institution?.clubs 
    ? ['ALL', ...new Set(institution.clubs.map((c) => c.category))]
    : ['ALL'];

  const filteredClubs = institution?.clubs.filter(
    (club) => categoryFilter === 'ALL' || club.category === categoryFilter
  ) || [];

  const handleJoinRequest = async () => {
    if (!institution) return;
    try {
      await requestToJoin({ variables: { institutionId: institution.id } });
    } catch (err) {
      console.error('Error requesting to join:', err);
    }
  };

  const handleLeave = async () => {
    if (!institution) return;
    if (window.confirm('Are you sure you want to leave this institution?')) {
      try {
        await leaveInstitution({ variables: { institutionId: institution.id } });
      } catch (err) {
        console.error('Error leaving institution:', err);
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
          <p className="text-gray-600 mb-4">The institution you're looking for doesn't exist.</p>
          <Link to="/institutions" className="text-primary-600 hover:underline">
            Browse all institutions
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-700 to-primary-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Logo */}
            <div className="flex-shrink-0">
              {institution.logo ? (
                <img
                  src={institution.logo}
                  alt={institution.name}
                  className="h-24 w-24 md:h-32 md:w-32 object-contain bg-white rounded-xl p-2"
                />
              ) : (
                <div className="h-24 w-24 md:h-32 md:w-32 bg-white/20 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-4xl md:text-5xl">
                    {institution.name.charAt(0)}
                  </span>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-grow text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{institution.name}</h1>
              <p className="text-white/80 max-w-2xl mb-4">{institution.description}</p>
              
              {/* Stats */}
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
                <div className="bg-white/10 rounded-lg px-4 py-2">
                  <span className="font-bold">{institution.memberCount}</span> members
                </div>
                <div className="bg-white/10 rounded-lg px-4 py-2">
                  <span className="font-bold">{institution.clubCount}</span> clubs
                </div>
                {institution.domain && (
                  <div className="bg-white/10 rounded-lg px-4 py-2">
                    @{institution.domain}
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex-shrink-0 flex flex-col gap-2">
              {isAuthenticated ? (
                <>
                  {isMember ? (
                    <>
                      {isAdmin && (
                        <Link
                          to={`/institutions/${slug}/admin`}
                          className="px-6 py-2 bg-white text-primary-700 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center"
                        >
                          Admin Dashboard
                        </Link>
                      )}
                      <Link
                        to={`/clubs/new?institutionId=${institution.id}&institutionName=${encodeURIComponent(institution.name)}`}
                        className="px-6 py-2 bg-accent-600 text-white rounded-lg font-semibold hover:bg-accent-700 transition-colors text-center"
                      >
                        Create Club
                      </Link>
                      <button
                        onClick={handleLeave}
                        disabled={leaving}
                        className="px-6 py-2 bg-white/10 text-white rounded-lg font-semibold hover:bg-white/20 transition-colors"
                      >
                        {leaving ? 'Leaving...' : 'Leave Institution'}
                      </button>
                    </>
                  ) : isPending ? (
                    <div className="px-6 py-2 bg-yellow-500/20 text-yellow-100 rounded-lg font-semibold text-center">
                      Request Pending
                    </div>
                  ) : (
                    <button
                      onClick={handleJoinRequest}
                      disabled={requesting}
                      className="px-6 py-2 bg-accent-600 text-white rounded-lg font-semibold hover:bg-accent-700 transition-colors"
                    >
                      {requesting ? 'Requesting...' : 'Request to Join'}
                    </button>
                  )}
                </>
              ) : (
                <Link
                  to="/login"
                  className="px-6 py-2 bg-accent-600 text-white rounded-lg font-semibold hover:bg-accent-700 transition-colors"
                >
                  Login to Join
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Admin Settings */}
      {isAdmin && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className="bg-white rounded-xl shadow-sm p-5 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900">Restrict clubs to institution members</h3>
              <p className="text-sm text-gray-500 mt-0.5">
                When enabled, only approved institution members can see and join clubs under this institution.
              </p>
            </div>
            <button
              onClick={() => {
                updateInstitution({
                  variables: {
                    input: {
                      id: institution.id,
                      restrictClubsToMembers: !institution.restrictClubsToMembers,
                    },
                  },
                });
              }}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                institution.restrictClubsToMembers ? 'bg-primary-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  institution.restrictClubsToMembers ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      )}

      {/* Pending Club Approvals (admin only) */}
      {isAdmin && pendingClubs.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
            <h3 className="font-semibold text-amber-900 mb-3 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Pending Club Requests ({pendingClubs.length})
            </h3>
            <div className="space-y-3">
              {pendingClubs.map((club: any) => {
                const creator = club.members?.find((m: any) => m.role === 'PRESIDENT')?.user;
                return (
                  <div key={club.id} className="bg-white rounded-lg p-4 flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">{club.name}</h4>
                      <p className="text-sm text-gray-600 line-clamp-1">{club.description}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Created by {creator ? `${creator.firstName} ${creator.lastName}` : 'Unknown'} &middot; {club.category}
                      </p>
                    </div>
                    <div className="flex gap-2 ml-4 flex-shrink-0">
                      <button
                        onClick={() => approveClub({ variables: { clubId: club.id } })}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => rejectClub({ variables: { clubId: club.id } })}
                        className="px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-medium hover:bg-red-200 transition-colors"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Clubs Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Clubs</h2>
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setCategoryFilter(category)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  categoryFilter === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredClubs.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl">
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
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <p className="text-gray-500">No clubs found in this category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredClubs.map((club) => (
              <Link
                key={club.id}
                to={`/clubs/${club.id}`}
                className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 group"
              >
                <div className="h-36 overflow-hidden">
                  <img
                    src={club.image || '/assets/placeholder.png'}
                    alt={club.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-1">
                      {club.name}
                    </h3>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      {club.category}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                    {club.description}
                  </p>
                  <div className="text-xs text-gray-500">
                    {club.memberCount} members
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
