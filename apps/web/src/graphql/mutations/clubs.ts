import { gql } from '@apollo/client';

export const REQUEST_TO_JOIN_CLUB = gql`
  mutation RequestToJoinClub($clubId: ID!) {
    requestToJoinClub(clubId: $clubId) {
      id
      role
      status
      requestedAt
      user {
        id
        fullName
      }
      club {
        id
        name
      }
    }
  }
`;

export const JOIN_CLUB_BY_INVITE_CODE = gql`
  mutation JoinClubByInviteCode($inviteCode: String!) {
    joinClubByInviteCode(inviteCode: $inviteCode) {
      id
      role
      status
      club {
        id
        name
      }
    }
  }
`;

export const REGENERATE_CLUB_INVITE_CODE = gql`
  mutation RegenerateClubInviteCode($clubId: ID!) {
    regenerateClubInviteCode(clubId: $clubId) {
      id
      inviteCode
    }
  }
`;

export const LEAVE_CLUB = gql`
  mutation LeaveClub($clubId: ID!) {
    leaveClub(clubId: $clubId)
  }
`;

export const CREATE_CLUB = gql`
  mutation CreateClub($input: CreateClubInput!) {
    createClub(input: $input) {
      id
      name
      description
      image
      logo
      meetingTime
      meetingLocation
      category
      visibility
      inviteCode
      institutionId
      approvalStatus
    }
  }
`;

export const UPDATE_CLUB = gql`
  mutation UpdateClub($id: ID!, $input: UpdateClubInput!) {
    updateClub(id: $id, input: $input) {
      id
      name
      description
      image
      logo
      meetingTime
      meetingLocation
      category
      visibility
      inviteCode
    }
  }
`;

export const REMOVE_CLUB = gql`
  mutation RemoveClub($id: ID!) {
    removeClub(id: $id)
  }
`;

export const APPROVE_CLUB_MEMBER = gql`
  mutation ApproveClubMember($clubId: ID!, $userId: ID!) {
    approveClubMember(clubId: $clubId, userId: $userId) {
      id
      role
      status
      approvedAt
      user {
        id
        firstName
        lastName
      }
    }
  }
`;

export const REJECT_CLUB_MEMBER = gql`
  mutation RejectClubMember($clubId: ID!, $userId: ID!) {
    rejectClubMember(clubId: $clubId, userId: $userId) {
      id
      status
      user {
        id
        firstName
        lastName
      }
    }
  }
`;

export const REMOVE_CLUB_MEMBER = gql`
  mutation RemoveClubMember($clubId: ID!, $userId: ID!) {
    removeClubMember(clubId: $clubId, userId: $userId)
  }
`;

export const UPDATE_CLUB_MEMBER_ROLE = gql`
  mutation UpdateClubMemberRole($clubId: ID!, $userId: ID!, $role: ClubMemberRole!) {
    updateClubMemberRole(clubId: $clubId, userId: $userId, role: $role) {
      id
      role
      user {
        id
        fullName
      }
    }
  }
`;

export const ADD_CLUB_MEDIA = gql`
  mutation AddClubMedia($clubId: ID!, $url: String!, $type: ClubMediaType!, $caption: String) {
    addClubMedia(clubId: $clubId, url: $url, type: $type, caption: $caption) {
      id
      url
      type
      isPrimary
      caption
    }
  }
`;

export const REMOVE_CLUB_MEDIA = gql`
  mutation RemoveClubMedia($mediaId: ID!) {
    removeClubMedia(mediaId: $mediaId)
  }
`;

export const APPROVE_CLUB = gql`
  mutation ApproveClub($clubId: ID!) {
    approveClub(clubId: $clubId) {
      id
      name
      approvalStatus
    }
  }
`;

export const REJECT_CLUB = gql`
  mutation RejectClub($clubId: ID!) {
    rejectClub(clubId: $clubId) {
      id
      name
      approvalStatus
    }
  }
`;

// Legacy support
export const JOIN_CLUB = REQUEST_TO_JOIN_CLUB;
export const UPDATE_MEMBER_ROLE = UPDATE_CLUB_MEMBER_ROLE;
