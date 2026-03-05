import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useMutation } from '@apollo/client';
import { useAppSelector } from '../store/hooks';
import { CREATE_INSTITUTION } from '../graphql/mutations/institutions';
import { RESEND_VERIFICATION_EMAIL } from '../graphql/mutations/auth';

const CreateInstitution = () => {
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.auth);
  const [createInstitution, { loading }] = useMutation(CREATE_INSTITUTION);
  const [resendVerification, { loading: resending }] = useMutation(RESEND_VERIFICATION_EMAIL);

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    logo: '',
    domain: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [showVerifyModal] = useState(!user?.emailVerified);
  const [verificationSent, setVerificationSent] = useState(false);

  useEffect(() => {
    const slug = formData.name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
    setFormData((prev) => ({ ...prev, slug }));
  }, [formData.name]);

  if (submitted) {
    return (
      <div className="container-app py-12">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Institution Submitted!</h2>
          <p className="text-gray-600 mb-8">
            Your institution has been submitted for review. A Super Admin will review your request and you'll be notified once it's approved.
          </p>
          <Link
            to="/institutions"
            className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
          >
            Back to Institutions
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const input: Record<string, string> = {
        name: formData.name,
        slug: formData.slug,
        description: formData.description,
      };
      if (formData.logo) input.logo = formData.logo;
      if (formData.domain) input.domain = formData.domain;

      await createInstitution({ variables: { input } });
      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || 'Failed to create institution');
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fd = new FormData();
    fd.append('file', file);

    try {
      const token = localStorage.getItem('accessToken');
      const res = await fetch('/api/uploads/avatar', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      const data = await res.json();
      if (data.url) {
        setFormData((prev) => ({ ...prev, logo: data.url }));
      }
    } catch {
      console.error('Failed to upload logo');
    }
  };

  return (
    <div className="container-app py-8">
      {/* Email Verification Modal */}
      {showVerifyModal && !user?.emailVerified && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8 text-center">
            <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <svg className="w-7 h-7 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Verify Your Email</h2>
            <p className="text-gray-600 text-sm mb-6">
              You need to verify your email before creating an institution. Check your inbox or resend the link below.
            </p>
            {verificationSent ? (
              <p className="text-green-700 text-sm font-medium mb-6">Verification email sent! Check your inbox.</p>
            ) : (
              <button
                onClick={async () => {
                  try {
                    await resendVerification();
                    setVerificationSent(true);
                  } catch {}
                }}
                disabled={resending}
                className="w-full mb-3 px-5 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 text-sm"
              >
                {resending ? 'Sending...' : 'Resend Verification Email'}
              </button>
            )}
            <div className="flex gap-3">
              <button
                onClick={() => navigate('/institutions')}
                className="flex-1 px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm"
              >
                Go Back
              </button>
              <button
                onClick={() => navigate('/settings')}
                className="flex-1 px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm"
              >
                Go to Settings
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <Link to="/institutions" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
            &larr; Back to Institutions
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mt-4">Create an Institution</h1>
          <p className="text-gray-600 mt-2">
            Submit your institution for review. Once approved, it will be visible to everyone on ClubsNow.
          </p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-sm">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Institution Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="e.g. University of Example"
              required
              minLength={2}
              maxLength={100}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">URL Slug</label>
            <div className="flex items-center gap-2">
              <span className="text-gray-500 text-sm">clubsnow.net/institutions/</span>
              <input
                type="text"
                value={formData.slug}
                onChange={(e) => setFormData((prev) => ({ ...prev, slug: e.target.value }))}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent font-mono text-sm"
                pattern="^[a-z0-9-]+$"
                required
                minLength={2}
                maxLength={50}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Only lowercase letters, numbers, and hyphens</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              rows={4}
              placeholder="Describe your institution, its purpose, and community..."
              required
              minLength={10}
              maxLength={2000}
            />
            <p className="text-xs text-gray-500 mt-1">{formData.description.length}/2000 characters</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Logo</label>
            <div className="flex items-center gap-4">
              {formData.logo && (
                <img src={formData.logo} alt="Logo preview" className="w-16 h-16 rounded-lg object-cover" />
              )}
              <label className="cursor-pointer px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                {formData.logo ? 'Change Logo' : 'Upload Logo'}
                <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Domain (optional)</label>
            <input
              type="text"
              value={formData.domain}
              onChange={(e) => setFormData((prev) => ({ ...prev, domain: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="e.g. example.edu"
            />
            <p className="text-xs text-gray-500 mt-1">
              If your institution has a specific email domain, members can be auto-verified
            </p>
          </div>

          <div className="pt-4 border-t border-gray-200 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate('/institutions')}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50"
            >
              {loading ? 'Submitting...' : 'Submit for Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateInstitution;
