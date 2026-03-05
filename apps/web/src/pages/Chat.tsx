import { useState, useEffect, useRef, useMemo } from 'react';
import { useQuery, useMutation, useSubscription, useLazyQuery } from '@apollo/client';
import { GET_MY_CHAT_ROOMS, GET_MESSAGES, GET_MESSAGEABLE_USERS } from '../graphql/queries/messages';
import { SEND_MESSAGE, GET_OR_CREATE_DIRECT_CHAT } from '../graphql/mutations/messages';
import { MESSAGE_RECEIVED } from '../graphql/subscriptions';
import { useAppSelector } from '../store/hooks';

function getInitials(user: any): string {
  if (user.displayName) return user.displayName[0].toUpperCase();
  return (user.firstName?.[0] || '?').toUpperCase();
}

function getUserDisplayName(u: any): string {
  return u.displayName || `${u.firstName} ${u.lastName}`;
}

function getDmDisplayName(room: any, currentUserId: string | undefined): string {
  if (room.type !== 'DIRECT') return room.name;
  const other = room.participants?.find((p: any) => p.id !== currentUserId);
  if (!other) return room.name;
  return other.fullName || `${other.firstName} ${other.lastName}`;
}

function getDmAvatar(room: any, currentUserId: string | undefined) {
  if (room.type !== 'DIRECT') return null;
  return room.participants?.find((p: any) => p.id !== currentUserId);
}

const Chat = () => {
  const { user } = useAppSelector((state) => state.auth);
  const [selectedRoom, setSelectedRoom] = useState<any>(null);
  const [messageInput, setMessageInput] = useState('');
  const [showNewDm, setShowNewDm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const { data: roomsData, loading: roomsLoading, refetch: refetchRooms } = useQuery(GET_MY_CHAT_ROOMS);

  const { data: messagesData, loading: messagesLoading } = useQuery(GET_MESSAGES, {
    variables: { chatRoomId: selectedRoom?.id, limit: 50, offset: 0 },
    skip: !selectedRoom,
  });

  const [loadMessageableUsers, { data: usersData, loading: usersLoading }] = useLazyQuery(
    GET_MESSAGEABLE_USERS,
    { fetchPolicy: 'network-only' },
  );

  const [sendMessage, { loading: sending }] = useMutation(SEND_MESSAGE, {
    refetchQueries: ['GetMessages'],
  });

  const [getOrCreateDm, { loading: creatingDm }] = useMutation(GET_OR_CREATE_DIRECT_CHAT);

  useSubscription(MESSAGE_RECEIVED, {
    variables: { chatRoomId: selectedRoom?.id },
    skip: !selectedRoom,
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messagesData?.messages]);

  useEffect(() => {
    if (showNewDm) {
      loadMessageableUsers();
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [showNewDm, loadMessageableUsers]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim() || !selectedRoom) return;

    await sendMessage({
      variables: {
        input: {
          content: messageInput,
          chatRoomId: selectedRoom.id,
        },
      },
    });
    setMessageInput('');
  };

  const handleStartDm = async (targetUserId: string) => {
    try {
      const { data } = await getOrCreateDm({ variables: { userId: targetUserId } });
      if (data?.getOrCreateDirectChat) {
        await refetchRooms();
        setSelectedRoom(data.getOrCreateDirectChat);
        setShowNewDm(false);
        setSearchQuery('');
      }
    } catch (err: any) {
      console.error('Failed to start DM:', err.message);
    }
  };

  const rooms = roomsData?.myChatRooms || [];
  const messages = [...(messagesData?.messages || [])].reverse();

  const filteredUsers = useMemo(() => {
    const users = usersData?.messageableUsers || [];
    if (!searchQuery.trim()) return users;
    const q = searchQuery.toLowerCase();
    return users.filter((u: any) => {
      const name = getUserDisplayName(u).toLowerCase();
      return name.includes(q);
    });
  }, [usersData, searchQuery]);

  const groupedMessages: { [key: string]: any[] } = {};
  messages.forEach((msg: any) => {
    const date = new Date(msg.createdAt).toLocaleDateString();
    if (!groupedMessages[date]) {
      groupedMessages[date] = [];
    }
    groupedMessages[date].push(msg);
  });

  return (
    <div className="h-[calc(100vh-5rem)] flex bg-gray-100">
      {/* Sidebar */}
      <div className="w-72 lg:w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
          <h2 className="font-bold text-lg text-gray-900">Messages</h2>
          <button
            onClick={() => setShowNewDm(true)}
            className="p-2 rounded-lg text-primary-600 hover:bg-primary-50 transition-colors"
            title="New direct message"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {roomsLoading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin w-6 h-6 border-3 border-primary-600 border-t-transparent rounded-full" />
            </div>
          ) : rooms.length === 0 ? (
            <div className="p-6 text-center text-gray-500">
              <svg className="w-12 h-12 mx-auto mb-3 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <p className="text-sm mb-3">No conversations yet</p>
              <button
                onClick={() => setShowNewDm(true)}
                className="text-sm text-primary-600 font-medium hover:underline"
              >
                Start a conversation
              </button>
            </div>
          ) : (
            rooms.map((room: any) => {
              const displayName = getDmDisplayName(room, user?.id);
              const otherUser = getDmAvatar(room, user?.id);
              const isDirect = room.type === 'DIRECT';

              return (
                <button
                  key={room.id}
                  onClick={() => setSelectedRoom(room)}
                  className={`w-full p-4 text-left transition-all duration-200 border-b border-gray-100 ${
                    selectedRoom?.id === room.id
                      ? 'bg-primary-50 border-l-4 border-l-primary-600'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center overflow-hidden flex-shrink-0">
                      {isDirect && otherUser?.avatar ? (
                        <img src={otherUser.avatar} alt={displayName} className="w-full h-full object-cover" />
                      ) : room.club?.image ? (
                        <img src={room.club.image} alt={room.name} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-primary-600 font-bold text-lg">
                          {displayName[0]?.toUpperCase()}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 truncate">{displayName}</p>
                      <p className="text-xs text-gray-500 capitalize">
                        {isDirect ? 'Direct message' : `${room.type?.toLowerCase()} chat`}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedRoom ? (
          <>
            {/* Chat Header */}
            <div className="bg-white border-b border-gray-200 p-4 shadow-sm">
              <div className="flex items-center gap-3">
                {(() => {
                  const isDirect = selectedRoom.type === 'DIRECT';
                  const otherUser = getDmAvatar(selectedRoom, user?.id);
                  const displayName = getDmDisplayName(selectedRoom, user?.id);
                  return (
                    <>
                      <div className="w-10 h-10 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center overflow-hidden">
                        {isDirect && otherUser?.avatar ? (
                          <img src={otherUser.avatar} alt={displayName} className="w-full h-full object-cover" />
                        ) : selectedRoom.club?.image ? (
                          <img src={selectedRoom.club.image} alt={selectedRoom.name} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-primary-600 font-bold">
                            {displayName[0]?.toUpperCase()}
                          </span>
                        )}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{displayName}</h3>
                        <p className="text-sm text-gray-500">
                          {isDirect ? 'Direct message' : `${selectedRoom.participants?.length || 0} participants`}
                        </p>
                      </div>
                    </>
                  );
                })()}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {messagesLoading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin w-6 h-6 border-3 border-primary-600 border-t-transparent rounded-full" />
                </div>
              ) : Object.keys(groupedMessages).length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  No messages yet. Start the conversation!
                </div>
              ) : (
                Object.entries(groupedMessages).map(([date, msgs]) => (
                  <div key={date}>
                    <div className="flex items-center justify-center mb-4">
                      <div className="px-3 py-1 bg-gray-200 rounded-full text-xs text-gray-600 font-medium">
                        {date}
                      </div>
                    </div>
                    <div className="space-y-3">
                      {msgs.map((message: any) => {
                        const isOwn = message.sender.id === user?.id;
                        return (
                          <div
                            key={message.id}
                            className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                          >
                            <div
                              className={`max-w-[70%] px-4 py-3 rounded-2xl ${
                                isOwn
                                  ? 'bg-gray-300 text-gray-900 rounded-br-sm'
                                  : 'bg-primary-600 text-white rounded-bl-sm'
                              }`}
                            >
                              {!isOwn && (
                                <p className="text-xs font-semibold text-white/80 mb-1">
                                  {message.sender.fullName}
                                </p>
                              )}
                              <p className="text-sm leading-relaxed">
                                {message.content}
                              </p>
                              <p
                                className={`text-xs mt-1 ${
                                  isOwn ? 'text-gray-500' : 'text-white/60'
                                }`}
                              >
                                {new Date(message.createdAt).toLocaleTimeString([], {
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <form onSubmit={handleSend} className="bg-white border-t border-gray-200 p-4">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-3 bg-gray-100 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-900 placeholder-gray-500"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend(e);
                    }
                  }}
                />
                <button
                  type="submit"
                  disabled={sending || !messageInput.trim()}
                  className="px-6 py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                >
                  {sending ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  )}
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500 bg-gray-50">
            <div className="text-center">
              <svg className="w-20 h-20 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <h3 className="text-lg font-semibold text-gray-700 mb-1">Select a conversation</h3>
              <p className="text-gray-500 mb-4">Choose a chat from the sidebar to start messaging</p>
              <button
                onClick={() => setShowNewDm(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                New Direct Message
              </button>
            </div>
          </div>
        )}
      </div>

      {/* New DM Modal */}
      {showNewDm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full max-h-[80vh] flex flex-col">
            <div className="p-5 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">New Message</h3>
              <button
                onClick={() => { setShowNewDm(false); setSearchQuery(''); }}
                className="p-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="px-5 py-3 border-b border-gray-100">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search people..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-100 border-0 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-900 placeholder-gray-500"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {usersLoading ? (
                <div className="flex justify-center py-10">
                  <div className="animate-spin w-6 h-6 border-3 border-primary-600 border-t-transparent rounded-full" />
                </div>
              ) : filteredUsers.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  <svg className="w-10 h-10 mx-auto mb-2 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p className="text-sm">
                    {searchQuery
                      ? 'No matching users found'
                      : 'No messageable users. Join an institution or club first!'}
                  </p>
                </div>
              ) : (
                <div className="py-1">
                  {filteredUsers.map((u: any) => (
                    <button
                      key={u.id}
                      onClick={() => handleStartDm(u.id)}
                      disabled={creatingDm}
                      className="w-full flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors text-left disabled:opacity-50"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center overflow-hidden flex-shrink-0">
                        {u.avatar ? (
                          <img src={u.avatar} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-primary-600 font-bold text-sm">
                            {getInitials(u)}
                          </span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 text-sm truncate">
                          {getUserDisplayName(u)}
                        </p>
                      </div>
                      <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chat;
