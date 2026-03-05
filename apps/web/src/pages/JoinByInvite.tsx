import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useMutation } from '@apollo/client';
import { JOIN_CLUB_BY_INVITE_CODE } from '../graphql/mutations/clubs';
import { useAppSelector } from '../store/hooks';

export default function JoinByInvite() {
  const { inviteCode } = useParams<{ inviteCode: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const [status, setStatus] = useState<'joining' | 'success' | 'error'>('joining');
  const [clubName, setClubName] = useState('');
  const [clubId, setClubId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [joinByInvite] = useMutation(JOIN_CLUB_BY_INVITE_CODE);

  useEffect(() => {
    if (!isAuthenticated || !inviteCode) return;

    joinByInvite({ variables: { inviteCode } })
      .then(({ data }) => {
        const club = data?.joinClubByInviteCode?.club;
        if (club) {
          setClubName(club.name);
          setClubId(club.id);
        }
        setStatus('success');
        setTimeout(() => {
          if (club?.id) navigate(`/clubs/${club.id}`, { replace: true });
        }, 2000);
      })
      .catch((err) => {
        setErrorMsg(err.message || 'Failed to join club');
        setStatus('error');
      });
  }, [isAuthenticated, inviteCode, joinByInvite, navigate]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-lg max-w-sm w-full p-8 text-center">
          <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Sign in to join</h2>
          <p className="text-sm text-gray-600 mb-6">You need to be logged in to use an invite link.</p>
          <Link
            to={`/login?redirect=/join/${inviteCode}`}
            className="block w-full px-5 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors text-sm"
          >
            Sign In
          </Link>
          <Link to="/register" className="block mt-3 text-sm text-primary-600 hover:underline">
            Don't have an account? Sign up
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-lg max-w-sm w-full p-8 text-center">
        {status === 'joining' && (
          <>
            <div className="animate-spin w-10 h-10 border-4 border-primary-600 border-t-transparent rounded-full mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-900 mb-1">Joining club...</h2>
            <p className="text-sm text-gray-500">Hang tight</p>
          </>
        )}

        {status === 'success' && (
          <>
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">You're in!</h2>
            <p className="text-sm text-gray-600 mb-4">
              You've joined <span className="font-semibold">{clubName}</span>. Redirecting...
            </p>
            {clubId && (
              <Link
                to={`/clubs/${clubId}`}
                className="text-sm text-primary-600 hover:underline font-medium"
              >
                Go to club now
              </Link>
            )}
          </>
        )}

        {status === 'error' && (
          <>
            <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-7 h-7 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">Couldn't join</h2>
            <p className="text-sm text-gray-600 mb-4">{errorMsg}</p>
            <Link
              to="/clubs"
              className="text-sm text-primary-600 hover:underline font-medium"
            >
              Browse clubs
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
