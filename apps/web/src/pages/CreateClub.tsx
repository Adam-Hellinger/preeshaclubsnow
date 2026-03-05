import { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useMutation, useQuery } from '@apollo/client';
import { useAppSelector } from '../store/hooks';
import { CREATE_CLUB } from '../graphql/mutations/clubs';
import { GET_MY_INSTITUTIONS } from '../graphql/queries/institutions';

const categories = [
  { value: 'ACADEMIC', label: 'Academic' },
  { value: 'ARTS', label: 'Arts' },
  { value: 'SPORTS', label: 'Sports' },
  { value: 'TECHNOLOGY', label: 'Technology' },
  { value: 'COMMUNITY', label: 'Community' },
  { value: 'OTHER', label: 'Other' },
];

const visibilityOptions = [
  {
    value: 'PUBLIC_OPEN',
    label: 'Completely Public (Open)',
    desc: 'Anyone can see and join instantly with a verified email.',
  },
  {
    value: 'PUBLIC_REQUEST',
    label: 'Completely Public (Request)',
    desc: 'Anyone can see the club, but must request to join.',
  },
  {
    value: 'RESTRICTED',
    label: 'Semi-Public',
    desc: 'Club page visible, but content hidden to non-members. Anyone can request to join.',
  },
  {
    value: 'PRIVATE',
    label: 'Private',
    desc: 'Only accessible via invite code or link.',
  },
];

const CreateClub = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedInstitutionId = searchParams.get('institutionId') || '';
  const preselectedInstitutionName = searchParams.get('institutionName') || '';
  const { user } = useAppSelector((state) => state.auth);
  const [createClub, { loading }] = useMutation(CREATE_CLUB);
  const { data: instData } = useQuery(GET_MY_INSTITUTIONS, { skip: !user || !!preselectedInstitutionId });

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'OTHER',
    visibility: 'PUBLIC_REQUEST',
    meetingTime: '',
    meetingLocation: '',
    institutionId: preselectedInstitutionId,
    logo: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const myInstitutions = instData?.myInstitutions || [];

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    try {
      const token = localStorage.getItem('accessToken');
      const res = await fetch('/api/uploads/club-logo', {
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const input: Record<string, string> = {
        name: formData.name,
        description: formData.description,
        category: formData.category,
        visibility: formData.visibility,
      };
      if (formData.meetingTime) input.meetingTime = formData.meetingTime;
      if (formData.meetingLocation) input.meetingLocation = formData.meetingLocation;
      if (formData.institutionId) input.institutionId = formData.institutionId;
      if (formData.logo) input.logo = formData.logo;

      const { data } = await createClub({ variables: { input } });
      const clubId = data?.createClub?.id;
      if (formData.institutionId) {
        setSubmitted(true);
      } else if (clubId) {
        navigate(`/clubs/${clubId}`);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to create club');
    }
  };

  if (submitted) {
    return (
      <div className="container-app py-12">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Club Submitted for Approval!</h2>
          <p className="text-gray-600 mb-8">
            Your club has been submitted to the institution admins for review.
            You'll be able to see it once it's approved.
          </p>
          <Link
            to="/clubs"
            className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
          >
            Back to Clubs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-app py-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <Link to="/clubs" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
            &larr; Back to Clubs
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mt-4">Create a Club</h1>
          <p className="text-gray-600 mt-2">
            Start a new club and invite others to join. You'll be the club leader.
          </p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-sm">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Club Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="e.g. Robotics Club"
              required
              minLength={2}
              maxLength={100}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              rows={4}
              placeholder="What is this club about? What do you do?"
              required
              minLength={10}
              maxLength={2000}
            />
            <p className="text-xs text-gray-500 mt-1">{formData.description.length}/2000 characters</p>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <div className="grid grid-cols-3 gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, category: cat.value }))}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all border ${
                    formData.category === cat.value
                      ? 'bg-primary-600 text-white border-primary-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Visibility */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Visibility</label>
            <div className="space-y-2">
              {visibilityOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, visibility: opt.value }))}
                  className={`w-full text-left px-4 py-3 rounded-lg border transition-all ${
                    formData.visibility === opt.value
                      ? 'border-primary-600 bg-primary-50 ring-1 ring-primary-600'
                      : 'border-gray-300 bg-white hover:bg-gray-50'
                  }`}
                >
                  <div className="font-medium text-sm text-gray-900">{opt.label}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Institution */}
          {preselectedInstitutionId ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Institution</label>
              <div className="px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-900 font-medium">
                {preselectedInstitutionName || 'Selected institution'}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                This club will be submitted for approval by institution admins before it appears publicly.
              </p>
            </div>
          ) : myInstitutions.length > 0 ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Institution (optional)</label>
              <select
                value={formData.institutionId}
                onChange={(e) => setFormData((prev) => ({ ...prev, institutionId: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
              >
                <option value="">Standalone (no institution)</option>
                {myInstitutions.map((inst: any) => (
                  <option key={inst.id} value={inst.id}>
                    {inst.name}
                  </option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-1">
                {formData.institutionId
                  ? 'This club will need approval from institution admins.'
                  : 'Link this club to an institution you belong to'}
              </p>
            </div>
          ) : null}

          {/* Logo */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Club Logo</label>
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

          {/* Meeting Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Meeting Time</label>
              <input
                type="text"
                value={formData.meetingTime}
                onChange={(e) => setFormData((prev) => ({ ...prev, meetingTime: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="e.g. Tuesdays 4-5pm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Meeting Location</label>
              <input
                type="text"
                value={formData.meetingLocation}
                onChange={(e) => setFormData((prev) => ({ ...prev, meetingLocation: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="e.g. Room 204"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="pt-4 border-t border-gray-200 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate('/clubs')}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50"
            >
              {loading ? 'Creating...' : 'Create Club'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateClub;
