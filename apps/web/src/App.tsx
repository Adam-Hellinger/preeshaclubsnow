import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { useAppSelector, useAppDispatch } from './store/hooks';
import { setUser, clearAuth } from './store/slices/authSlice';
import { GET_CURRENT_USER } from './graphql/queries/auth';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Landing from './pages/Landing';
import Clubs from './pages/Clubs';
import ClubDetail from './pages/ClubDetail';
import Chat from './pages/Chat';
import Announcements from './pages/Announcements';
import Calendar from './pages/Calendar';
import Login from './pages/Login';
import Register from './pages/Register';
import AuthCallback from './pages/AuthCallback';
import NotFound from './pages/NotFound';
import Institutions from './pages/Institutions';
import InstitutionDetail from './pages/InstitutionDetail';
import InstitutionAdmin from './pages/InstitutionAdmin';
import ClubEdit from './pages/ClubEdit';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import VerifyEmail from './pages/VerifyEmail';
import CreateInstitution from './pages/CreateInstitution';
import AdminDashboard from './pages/AdminDashboard';
import JoinByInvite from './pages/JoinByInvite';
import CreateClub from './pages/CreateClub';

function App() {
  const dispatch = useAppDispatch();
  const { isAuthenticated, user, accessToken } = useAppSelector((state) => state.auth);

  const { data, error } = useQuery(GET_CURRENT_USER, {
    skip: !accessToken || !!user,
    fetchPolicy: 'network-only',
  });

  useEffect(() => {
    if (data?.currentUser) {
      dispatch(setUser(data.currentUser));
    }
  }, [data, dispatch]);

  useEffect(() => {
    if (error && accessToken) {
      dispatch(clearAuth());
    }
  }, [error, accessToken, dispatch]);

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/auth/callback" element={<AuthCallback />} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="/join/:inviteCode" element={<JoinByInvite />} />

      {/* Routes with layout */}
      <Route element={<Layout />}>
        <Route path="/clubs" element={<Clubs />} />
        <Route path="/clubs/:id" element={<ClubDetail />} />
        <Route path="/institutions" element={<Institutions />} />
        <Route path="/institutions/:slug" element={<InstitutionDetail />} />
        <Route path="/profile/:userId" element={<Profile />} />
        
        {/* Protected routes */}
        <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
          <Route path="/chat" element={<Chat />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/institutions/:slug/admin" element={<InstitutionAdmin />} />
          <Route path="/clubs/new" element={<CreateClub />} />
          <Route path="/clubs/:id/edit" element={<ClubEdit />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/institutions/new" element={<CreateInstitution />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
