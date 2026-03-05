// User types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export enum UserRole {
  STUDENT = 'STUDENT',
  CLUB_LEADER = 'CLUB_LEADER',
  ADMIN = 'ADMIN',
}

export interface CreateUserInput {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthPayload {
  accessToken: string;
  refreshToken: string;
  user: User;
}

// Club types
export interface Club {
  id: string;
  name: string;
  description: string;
  image: string;
  meetingTime?: string;
  meetingLocation?: string;
  category: ClubCategory;
  members: ClubMember[];
  announcements: Announcement[];
  events: Event[];
  createdAt: Date;
  updatedAt: Date;
}

export enum ClubCategory {
  ACADEMIC = 'ACADEMIC',
  ARTS = 'ARTS',
  SPORTS = 'SPORTS',
  TECHNOLOGY = 'TECHNOLOGY',
  COMMUNITY = 'COMMUNITY',
  OTHER = 'OTHER',
}

export interface ClubMember {
  id: string;
  user: User;
  club: Club;
  role: ClubMemberRole;
  joinedAt: Date;
}

export enum ClubMemberRole {
  MEMBER = 'MEMBER',
  OFFICER = 'OFFICER',
  PRESIDENT = 'PRESIDENT',
}

export interface CreateClubInput {
  name: string;
  description: string;
  image?: string;
  meetingTime?: string;
  meetingLocation?: string;
  category: ClubCategory;
}

// Announcement types
export interface Announcement {
  id: string;
  title: string;
  content: string;
  club: Club;
  author: User;
  pinned: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateAnnouncementInput {
  title: string;
  content: string;
  clubId: string;
  pinned?: boolean;
}

// Message types
export interface Message {
  id: string;
  content: string;
  sender: User;
  chatRoom: ChatRoom;
  createdAt: Date;
}

export interface ChatRoom {
  id: string;
  name: string;
  type: ChatRoomType;
  club?: Club;
  participants: User[];
  messages: Message[];
  createdAt: Date;
}

export enum ChatRoomType {
  CLUB = 'CLUB',
  DIRECT = 'DIRECT',
  GROUP = 'GROUP',
}

export interface SendMessageInput {
  content: string;
  chatRoomId: string;
}

// Event types
export interface Event {
  id: string;
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;
  location?: string;
  club: Club;
  createdBy: User;
  attendees: User[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateEventInput {
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;
  location?: string;
  clubId: string;
}

// API Response types
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

export interface ApiError {
  message: string;
  code: string;
  statusCode: number;
}
