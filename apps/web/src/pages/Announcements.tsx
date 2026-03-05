import { useQuery } from '@apollo/client';
import { GET_ANNOUNCEMENTS } from '../graphql/queries/announcements';

const Announcements = () => {
  const { data, loading } = useQuery(GET_ANNOUNCEMENTS);

  const announcements = data?.announcements || [];

  // Group by date
  const groupedAnnouncements = announcements.reduce((groups: any, announcement: any) => {
    const date = new Date(announcement.createdAt).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(announcement);
    return groups;
  }, {});

  return (
    <div className="py-8">
      <div className="container-app max-w-3xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold mb-2">Announcements</h1>
          <p className="text-gray-600">
            Stay updated with the latest news from your clubs
          </p>
        </div>

        {/* Announcements */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full" />
          </div>
        ) : announcements.length === 0 ? (
          <div className="text-center py-12 card">
            <svg
              className="w-16 h-16 text-gray-300 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
              />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No announcements yet
            </h3>
            <p className="text-gray-600">
              Check back later for updates from your clubs
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {Object.entries(groupedAnnouncements).map(([date, dayAnnouncements]: [string, any]) => (
              <div key={date}>
                <h2 className="text-sm font-medium text-gray-500 mb-4">{date}</h2>
                <div className="space-y-4">
                  {dayAnnouncements.map((announcement: any) => (
                    <div key={announcement.id} className="card">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
                          {announcement.club.image ? (
                            <img
                              src={announcement.club.image}
                              alt={announcement.club.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-500 font-medium">
                              {announcement.club.name[0]}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-primary-600">
                              {announcement.club.name}
                            </span>
                            {announcement.pinned && (
                              <span className="px-2 py-0.5 bg-primary-100 text-primary-600 text-xs rounded-full">
                                Pinned
                              </span>
                            )}
                          </div>
                          <h3 className="font-bold text-lg mb-2">
                            {announcement.title}
                          </h3>
                          <p className="text-gray-600 whitespace-pre-wrap">
                            {announcement.content}
                          </p>
                          <div className="flex items-center gap-2 mt-4 text-sm text-gray-500">
                            <span>Posted by {announcement.author.fullName}</span>
                            <span>•</span>
                            <span>
                              {new Date(announcement.createdAt).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Announcements;
