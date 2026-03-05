import { useState, useRef, useEffect } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_ME } from '../graphql/queries/auth';
import { UPDATE_USER } from '../graphql/mutations/users';
import { RESEND_VERIFICATION_EMAIL } from '../graphql/mutations/auth';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { setUser } from '../store/slices/authSlice';

type Tab = 'profile' | 'academic' | 'social' | 'privacy' | 'account';

const Settings = () => {
  const dispatch = useAppDispatch();
  const { user: authUser } = useAppSelector((state) => state.auth);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    displayName: '',
    pronouns: '',
    bio: '',
    avatar: '',
    major: '',
    graduationYear: '' as string | number,
    linkedIn: '',
    instagram: '',
    website: '',
    showEmail: false,
    showPronouns: true,
    showMajor: true,
    showGraduationYear: true,
    showSocials: true,
  });

  const [passwordForm, setPasswordForm] = useState({
    newPassword: '',
    confirmPassword: '',
  });

  const { data, loading } = useQuery(GET_ME, {
    fetchPolicy: 'network-only',
    onCompleted: (data) => {
      if (data?.me) {
        setForm({
          firstName: data.me.firstName || '',
          lastName: data.me.lastName || '',
          displayName: data.me.displayName || '',
          pronouns: data.me.pronouns || '',
          bio: data.me.bio || '',
          avatar: data.me.avatar || '',
          major: data.me.major || '',
          graduationYear: data.me.graduationYear || '',
          linkedIn: data.me.linkedIn || '',
          instagram: data.me.instagram || '',
          website: data.me.website || '',
          showEmail: data.me.showEmail ?? false,
          showPronouns: data.me.showPronouns ?? true,
          showMajor: data.me.showMajor ?? true,
          showGraduationYear: data.me.showGraduationYear ?? true,
          showSocials: data.me.showSocials ?? true,
        });
      }
    },
  });

  const [updateUser] = useMutation(UPDATE_USER);
  const [resendVerification, { loading: resendingVerification }] = useMutation(RESEND_VERIFICATION_EMAIL);
  const [verificationSent, setVerificationSent] = useState(false);

  useEffect(() => {
    if (successMsg) {
      const timer = setTimeout(() => setSuccessMsg(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [successMsg]);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingAvatar(true);
    setErrorMsg('');
    const formData = new FormData();
    formData.append('file', file);

    try {
      const token = localStorage.getItem('accessToken');
      const response = await fetch('/api/uploads/avatar', {
        method: 'POST',
        body: formData,
        headers: {
          Authorization: token ? `Bearer ${token}` : '',
        },
      });

      if (response.ok) {
        const result = await response.json();
        setForm((prev) => ({ ...prev, avatar: result.url }));
      } else {
        setErrorMsg('Failed to upload avatar');
      }
    } catch {
      setErrorMsg('Error uploading avatar');
    } finally {
      setUploadingAvatar(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSave = async () => {
    if (!authUser) return;
    setSaving(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const input: Record<string, any> = {
        firstName: form.firstName,
        lastName: form.lastName,
        displayName: form.displayName || null,
        pronouns: form.pronouns || null,
        bio: form.bio || null,
        avatar: form.avatar || null,
        major: form.major || null,
        graduationYear: form.graduationYear ? Number(form.graduationYear) : null,
        linkedIn: form.linkedIn || null,
        instagram: form.instagram || null,
        website: form.website || null,
        showEmail: form.showEmail,
        showPronouns: form.showPronouns,
        showMajor: form.showMajor,
        showGraduationYear: form.showGraduationYear,
        showSocials: form.showSocials,
      };

      const { data } = await updateUser({
        variables: { id: authUser.id, input },
      });

      if (data?.updateUser) {
        dispatch(setUser({
          ...authUser,
          firstName: data.updateUser.firstName,
          lastName: data.updateUser.lastName,
          avatar: data.updateUser.avatar,
          displayName: data.updateUser.displayName,
          pronouns: data.updateUser.pronouns,
          bio: data.updateUser.bio,
          major: data.updateUser.major,
          graduationYear: data.updateUser.graduationYear,
          linkedIn: data.updateUser.linkedIn,
          instagram: data.updateUser.instagram,
          website: data.updateUser.website,
          showEmail: data.updateUser.showEmail,
          showPronouns: data.updateUser.showPronouns,
          showMajor: data.updateUser.showMajor,
          showGraduationYear: data.updateUser.showGraduationYear,
          showSocials: data.updateUser.showSocials,
        }));
        setSuccessMsg('Profile updated successfully!');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async () => {
    if (!authUser) return;
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setErrorMsg('Passwords do not match');
      return;
    }
    if (passwordForm.newPassword.length < 8) {
      setErrorMsg('Password must be at least 8 characters');
      return;
    }

    setSaving(true);
    setErrorMsg('');
    try {
      await updateUser({
        variables: {
          id: authUser.id,
          input: { password: passwordForm.newPassword },
        },
      });
      setPasswordForm({ newPassword: '', confirmPassword: '' });
      setSuccessMsg('Password updated successfully!');
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to update password');
    } finally {
      setSaving(false);
    }
  };

  if (loading && !data) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: 'profile', label: 'Profile' },
    { key: 'academic', label: 'Academic' },
    { key: 'social', label: 'Social Links' },
    { key: 'privacy', label: 'Privacy' },
    { key: 'account', label: 'Account' },
  ];

  return (
    <div className="container-app py-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Settings</h1>

      {/* Notifications */}
      {successMsg && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">
          {successMsg}
        </div>
      )}
      {errorMsg && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
          {errorMsg}
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="md:w-48 flex-shrink-0">
          <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-x-visible">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2.5 text-sm font-medium rounded-lg text-left whitespace-nowrap transition-colors ${
                  activeTab === tab.key
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">Profile</h2>

              {/* Avatar */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Profile Picture
                </label>
                <div className="flex items-center gap-4">
                  {form.avatar ? (
                    <img
                      src={form.avatar}
                      alt="Avatar"
                      className="w-20 h-20 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center">
                      <span className="text-primary-600 font-bold text-2xl">
                        {form.firstName?.[0]}{form.lastName?.[0]}
                      </span>
                    </div>
                  )}
                  <div className="flex flex-col gap-2">
                    <label className="cursor-pointer px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium inline-block text-center">
                      {uploadingAvatar ? 'Uploading...' : 'Upload Photo'}
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        className="hidden"
                        onChange={handleAvatarUpload}
                        disabled={uploadingAvatar}
                      />
                    </label>
                    {form.avatar && (
                      <button
                        onClick={() => setForm((prev) => ({ ...prev, avatar: '' }))}
                        className="text-xs text-red-500 hover:text-red-700"
                      >
                        Remove photo
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Name fields */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={form.firstName}
                    onChange={(e) => setForm((prev) => ({ ...prev, firstName: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={form.lastName}
                    onChange={(e) => setForm((prev) => ({ ...prev, lastName: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Display Name
                </label>
                <input
                  type="text"
                  value={form.displayName}
                  onChange={(e) => setForm((prev) => ({ ...prev, displayName: e.target.value }))}
                  placeholder="Optional alternative name shown on your profile"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Pronouns
                </label>
                <input
                  type="text"
                  value={form.pronouns}
                  onChange={(e) => setForm((prev) => ({ ...prev, pronouns: e.target.value }))}
                  placeholder="e.g., she/her, he/him, they/them"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Bio
                </label>
                <textarea
                  value={form.bio}
                  onChange={(e) => setForm((prev) => ({ ...prev, bio: e.target.value }))}
                  placeholder="Tell people a bit about yourself..."
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                />
              </div>

              <button
                onClick={handleSave}
                disabled={saving}
                className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors text-sm font-medium disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          )}

          {/* Academic Tab */}
          {activeTab === 'academic' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">Academic Info</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Major / Field of Study
                </label>
                <input
                  type="text"
                  value={form.major}
                  onChange={(e) => setForm((prev) => ({ ...prev, major: e.target.value }))}
                  placeholder="e.g., Computer Science"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Graduation Year
                </label>
                <input
                  type="number"
                  value={form.graduationYear}
                  onChange={(e) => setForm((prev) => ({ ...prev, graduationYear: e.target.value }))}
                  placeholder="e.g., 2027"
                  min={2020}
                  max={2040}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <button
                onClick={handleSave}
                disabled={saving}
                className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors text-sm font-medium disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          )}

          {/* Social Links Tab */}
          {activeTab === 'social' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">Social Links</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  LinkedIn
                </label>
                <input
                  type="url"
                  value={form.linkedIn}
                  onChange={(e) => setForm((prev) => ({ ...prev, linkedIn: e.target.value }))}
                  placeholder="https://linkedin.com/in/yourprofile"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Instagram
                </label>
                <input
                  type="text"
                  value={form.instagram}
                  onChange={(e) => setForm((prev) => ({ ...prev, instagram: e.target.value }))}
                  placeholder="@yourusername"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Personal Website
                </label>
                <input
                  type="url"
                  value={form.website}
                  onChange={(e) => setForm((prev) => ({ ...prev, website: e.target.value }))}
                  placeholder="https://yourwebsite.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <button
                onClick={handleSave}
                disabled={saving}
                className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors text-sm font-medium disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          )}

          {/* Privacy Tab */}
          {activeTab === 'privacy' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">Privacy Settings</h2>
              <p className="text-sm text-gray-500">
                Control what information is visible on your public profile. Your name, avatar, bio, and club memberships are always public.
              </p>

              <div className="space-y-4">
                <ToggleRow
                  label="Show Email"
                  description="Allow others to see your email address"
                  checked={form.showEmail}
                  onChange={(val) => setForm((prev) => ({ ...prev, showEmail: val }))}
                />
                <ToggleRow
                  label="Show Pronouns"
                  description="Display your pronouns on your profile"
                  checked={form.showPronouns}
                  onChange={(val) => setForm((prev) => ({ ...prev, showPronouns: val }))}
                />
                <ToggleRow
                  label="Show Major"
                  description="Display your field of study"
                  checked={form.showMajor}
                  onChange={(val) => setForm((prev) => ({ ...prev, showMajor: val }))}
                />
                <ToggleRow
                  label="Show Graduation Year"
                  description="Display your expected graduation year"
                  checked={form.showGraduationYear}
                  onChange={(val) => setForm((prev) => ({ ...prev, showGraduationYear: val }))}
                />
                <ToggleRow
                  label="Show Social Links"
                  description="Display your LinkedIn, Instagram, and website"
                  checked={form.showSocials}
                  onChange={(val) => setForm((prev) => ({ ...prev, showSocials: val }))}
                />
              </div>

              <button
                onClick={handleSave}
                disabled={saving}
                className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors text-sm font-medium disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          )}

          {/* Account Tab */}
          {activeTab === 'account' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">Account</h2>

              {/* Email Verification Status */}
              {authUser?.emailVerified === false && (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-amber-800">Email not verified</p>
                      <p className="text-xs text-amber-700 mt-1">
                        Verify your email to unlock all features, including creating institutions.
                      </p>
                      <div className="mt-3">
                        {verificationSent ? (
                          <span className="text-sm text-green-700 font-medium">Verification email sent! Check your inbox.</span>
                        ) : (
                          <button
                            onClick={async () => {
                              try {
                                await resendVerification();
                                setVerificationSent(true);
                              } catch (err: any) {
                                setErrorMsg(err.message || 'Failed to send verification email');
                              }
                            }}
                            disabled={resendingVerification}
                            className="px-4 py-1.5 bg-amber-600 text-white text-sm rounded-lg font-medium hover:bg-amber-700 transition-colors disabled:opacity-50"
                          >
                            {resendingVerification ? 'Sending...' : 'Resend Verification Email'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {authUser?.emailVerified && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm text-green-800 font-medium">Email verified</span>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={data?.me?.email || ''}
                  disabled
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-500 cursor-not-allowed"
                />
                <p className="mt-1 text-xs text-gray-400">Email cannot be changed.</p>
              </div>

              <hr className="border-gray-200" />

              <h3 className="text-md font-semibold text-gray-900">Change Password</h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm((prev) => ({ ...prev, newPassword: e.target.value }))}
                  placeholder="Minimum 8 characters"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                  placeholder="Re-enter your new password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <button
                onClick={handlePasswordChange}
                disabled={saving || !passwordForm.newPassword}
                className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors text-sm font-medium disabled:opacity-50"
              >
                {saving ? 'Updating...' : 'Update Password'}
              </button>

              <hr className="border-gray-200" />

              {/* MFA Section */}
              <h3 className="text-md font-semibold text-gray-900">Two-Factor Authentication</h3>
              <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex-1 pr-4">
                    <p className="text-sm font-medium text-gray-900">Email MFA</p>
                    <p className="text-xs text-gray-500 mt-1">
                      When enabled, you'll receive a 6-digit code via email each time you sign in.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={data?.me?.mfaEnabled ?? false}
                    onClick={async () => {
                      if (!authUser) return;
                      const newVal = !(data?.me?.mfaEnabled ?? false);
                      setSaving(true);
                      setErrorMsg('');
                      try {
                        const { data: result } = await updateUser({
                          variables: { id: authUser.id, input: { mfaEnabled: newVal } },
                        });
                        if (result?.updateUser) {
                          dispatch(setUser({ ...authUser, mfaEnabled: result.updateUser.mfaEnabled }));
                          setSuccessMsg(newVal ? 'Two-factor authentication enabled' : 'Two-factor authentication disabled');
                        }
                      } catch (err: any) {
                        setErrorMsg(err.message || 'Failed to update MFA setting');
                      } finally {
                        setSaving(false);
                      }
                    }}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ${
                      data?.me?.mfaEnabled ? 'bg-primary-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        data?.me?.mfaEnabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                {data?.me?.mfaEnabled && (
                  <div className="mt-3 flex items-center gap-2 text-xs text-green-700 bg-green-50 px-3 py-2 rounded-md">
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    Your account is protected with email-based two-factor authentication.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ToggleRow = ({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (val: boolean) => void;
}) => (
  <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
    <div>
      <p className="text-sm font-medium text-gray-900">{label}</p>
      <p className="text-xs text-gray-500">{description}</p>
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        checked ? 'bg-primary-600' : 'bg-gray-300'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  </div>
);

export default Settings;
