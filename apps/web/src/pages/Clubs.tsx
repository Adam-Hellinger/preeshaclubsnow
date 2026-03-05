import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { GET_CLUBS, SEARCH_CLUBS } from '../graphql/queries/clubs';
import { JOIN_CLUB_BY_INVITE_CODE } from '../graphql/mutations/clubs';
import { useAppSelector } from '../store/hooks';

const categories = [
  { value: null, label: 'All' },
  { value: 'ACADEMIC', label: 'Academic' },
  { value: 'ARTS', label: 'Arts' },
  { value: 'SPORTS', label: 'Sports' },
  { value: 'TECHNOLOGY', label: 'Technology' },
  { value: 'COMMUNITY', label: 'Community' },
  { value: 'OTHER', label: 'Other' },
];

const Clubs = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showInviteInput, setShowInviteInput] = useState(false);
  const [inviteCode, setInviteCode] = useState('');
  const [inviteError, setInviteError] = useState('');
  const [inviteLoading, setInviteLoading] = useState(false);

  const [joinByInvite] = useMutation(JOIN_CLUB_BY_INVITE_CODE);

  const extractInviteCode = (input: string): string => {
    const trimmed = input.trim();
    const match = trimmed.match(/\/join\/([a-zA-Z0-9-]+)\/?$/);
    if (match) return match[1];
    return trimmed;
  };

  const handleInviteSubmit = async () => {
    const code = extractInviteCode(inviteCode);
    if (!code) return;
    setInviteError('');
    setInviteLoading(true);
    try {
      const { data } = await joinByInvite({ variables: { inviteCode: code } });
      const clubId = data?.joinClubByInviteCode?.club?.id;
      if (clubId) navigate(`/clubs/${clubId}`);
    } catch (err: any) {
      setInviteError(err.message || 'Invalid invite code');
    } finally {
      setInviteLoading(false);
    }
  };

  const { data: clubsData, loading: clubsLoading } = useQuery(GET_CLUBS, {
    variables: { category: selectedCategory },
    skip: searchQuery.length > 0,
    fetchPolicy: 'cache-and-network',
  });

  const { data: searchData, loading: searchLoading } = useQuery(SEARCH_CLUBS, {
    variables: { query: searchQuery },
    skip: searchQuery.length === 0,
    fetchPolicy: 'cache-and-network',
  });

  const clubs = searchQuery ? searchData?.searchClubs : clubsData?.clubs || [];
  const loading = clubsLoading || searchLoading;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Section - Matching Example Style */}
      <div className="bg-white shadow-sm py-6 sticky top-20 z-30">
        <div className="container-app">
          <div className="flex items-center gap-4 max-w-2xl mx-auto">
            {/* Search Input */}
            <div className="relative flex-1">
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                placeholder="Search clubs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-100 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-900 placeholder-gray-500"
              />
            </div>

            {/* Filter Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-3 rounded-lg transition-colors ${
                showFilters || selectedCategory
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </button>

            {/* Invite Code Button */}
            {isAuthenticated && (
              <button
                onClick={() => { setShowInviteInput(!showInviteInput); setInviteError(''); }}
                className={`p-3 rounded-lg transition-colors ${
                  showInviteInput
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                title="Join with invite code"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                </svg>
              </button>
            )}

            {/* Create Club Button */}
            {isAuthenticated && (
              <Link
                to="/clubs/new"
                className="p-3 rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors"
                title="Create a club"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </Link>
            )}
          </div>

          {/* Filter Dropdown */}
          {showFilters && (
            <div className="mt-4 max-w-2xl mx-auto">
              <div className="flex flex-wrap gap-2 justify-center">
                {categories.map((cat) => (
                  <button
                    key={cat.value || 'all'}
                    onClick={() => {
                      setSelectedCategory(cat.value);
                      setSearchQuery('');
                    }}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      selectedCategory === cat.value
                        ? 'bg-primary-600 text-white shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Invite Code Input */}
          {showInviteInput && (
            <div className="mt-4 max-w-md mx-auto">
              <p className="text-sm text-gray-600 text-center mb-2">Have an invite code or link? Enter it below to join a private club.</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Invite code or link..."
                  value={inviteCode}
                  onChange={(e) => { setInviteCode(e.target.value); setInviteError(''); }}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleInviteSubmit(); }}
                  className="flex-1 px-4 py-2.5 bg-gray-100 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-900 placeholder-gray-500 text-sm"
                />
                <button
                  onClick={handleInviteSubmit}
                  disabled={inviteLoading || !inviteCode.trim()}
                  className="px-5 py-2.5 bg-primary-600 text-white rounded-lg font-medium text-sm hover:bg-primary-700 transition-colors disabled:opacity-50"
                >
                  {inviteLoading ? 'Joining...' : 'Join'}
                </button>
              </div>
              {inviteError && (
                <p className="text-sm text-red-600 mt-2 text-center">{inviteError}</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Clubs Grid */}
      <div className="container-app py-8">
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="animate-spin w-10 h-10 border-4 border-primary-600 border-t-transparent rounded-full" />
          </div>
        ) : clubs.length === 0 ? (
          <div className="text-center py-16">
            <svg
              className="w-20 h-20 text-gray-300 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No clubs found</h3>
            <p className="text-gray-600">
              Try adjusting your search or filter criteria
            </p>
          </div>
        ) : (
          <div 
            className="grid gap-5"
            style={{ 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 280px))',
              justifyContent: 'center'
            }}
          >
            {clubs.map((club: any) => (
              <Link
                key={club.id}
                to={`/clubs/${club.id}`}
                className="club-card group"
              >
                {/* Card Image */}
                <div className="h-36 bg-gradient-to-br from-primary-100 to-primary-200 overflow-hidden">
                  <img
                    src={club.image || '/assets/codingClub.png'}
                    alt={club.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.src = '/assets/codingClub.png';
                    }}
                  />
                </div>

                {/* Card Content */}
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors line-clamp-1">
                    {club.name}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                    {club.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      {club.memberCount || 0} members
                    </span>
                    <div className="flex items-center gap-1.5">
                      {club.visibility === 'RESTRICTED' && (
                        <span className="inline-block px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded-full">
                          Restricted
                        </span>
                      )}
                      <span className="inline-block px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                        {club.category || 'General'}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Clubs;
