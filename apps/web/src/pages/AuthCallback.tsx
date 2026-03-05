import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { useAppDispatch } from '../store/hooks';
import { setCredentials } from '../store/slices/authSlice';
import { GET_CURRENT_USER } from '../graphql/queries/auth';

const AuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const accessToken = searchParams.get('accessToken');
  const refreshToken = searchParams.get('refreshToken');

  const { data, loading, error } = useQuery(GET_CURRENT_USER, {
    skip: !accessToken,
    context: {
      headers: {
        authorization: accessToken ? `Bearer ${accessToken}` : '',
      },
    },
  });

  useEffect(() => {
    if (accessToken && refreshToken) {
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
    }
  }, [accessToken, refreshToken]);

  useEffect(() => {
    if (data?.currentUser && accessToken && refreshToken) {
      dispatch(
        setCredentials({
          user: data.currentUser,
          accessToken,
          refreshToken,
        })
      );
      navigate('/clubs', { replace: true });
    }
  }, [data, accessToken, refreshToken, dispatch, navigate]);

  useEffect(() => {
    if (error || (!accessToken && !loading)) {
      navigate('/login', { replace: true });
    }
  }, [error, accessToken, loading, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full mx-auto mb-4" />
        <p className="text-gray-600">Completing sign in...</p>
      </div>
    </div>
  );
};

export default AuthCallback;
