import { gql } from '@apollo/client';

export const GET_CLUBS = gql`
  query GetClubs($category: ClubCategory, $institutionId: ID) {
    clubs(category: $category, institutionId: $institutionId) {
      id
      name
      description
      image
      logo
      meetingTime
      meetingLocation
      category
      visibility
      memberCount
      institution {
        id
        name
        slug
      }
    }
  }
`;

export const GET_CLUB = gql`
  query GetClub($id: ID!) {
    club(id: $id) {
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
      memberCount
      institutionId
      institution {
        id
        name
        slug
        restrictClubsToMembers
      }
      members {
        id
        role
        status
        joinedAt
        requestedAt
        user {
          id
          firstName
          lastName
          avatar
          fullName
        }
      }
      media {
        id
        url
        type
        isPrimary
        caption
      }
      announcements {
        id
        title
        content
        pinned
        createdAt
        author {
          id
          fullName
          avatar
        }
      }
      events {
        id
        title
        description
        startDate
        endDate
        location
      }
    }
  }
`;

export const SEARCH_CLUBS = gql`
  query SearchClubs($query: String!, $institutionId: ID) {
    searchClubs(query: $query, institutionId: $institutionId) {
      id
      name
      description
      image
      category
      visibility
      memberCount
    }
  }
`;

export const GET_PENDING_CLUBS_FOR_INSTITUTION = gql`
  query GetPendingClubsForInstitution($institutionId: ID!) {
    pendingClubsForInstitution(institutionId: $institutionId) {
      id
      name
      description
      category
      visibility
      approvalStatus
      createdAt
      members {
        id
        role
        user {
          id
          firstName
          lastName
          email
        }
      }
    }
  }
`;

export const GET_PENDING_CLUB_REQUESTS = gql`
  query GetPendingClubRequests($clubId: ID!) {
    pendingClubRequests(clubId: $clubId) {
      id
      role
      status
      requestedAt
      user {
        id
        email
        firstName
        lastName
        avatar
      }
    }
  }
`;
