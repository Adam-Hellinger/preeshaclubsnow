import { gql } from '@apollo/client';

export const GET_ANNOUNCEMENTS = gql`
  query GetAnnouncements($clubId: ID) {
    announcements(clubId: $clubId) {
      id
      title
      content
      pinned
      createdAt
      updatedAt
      author {
        id
        firstName
        lastName
        avatar
        fullName
      }
      club {
        id
        name
        image
      }
    }
  }
`;

export const GET_ANNOUNCEMENT = gql`
  query GetAnnouncement($id: ID!) {
    announcement(id: $id) {
      id
      title
      content
      pinned
      createdAt
      updatedAt
      author {
        id
        firstName
        lastName
        avatar
        fullName
      }
      club {
        id
        name
      }
    }
  }
`;
