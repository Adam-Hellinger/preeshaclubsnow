import { gql } from '@apollo/client';

export const CREATE_ANNOUNCEMENT = gql`
  mutation CreateAnnouncement($input: CreateAnnouncementInput!) {
    createAnnouncement(input: $input) {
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
      club {
        id
        name
      }
    }
  }
`;

export const UPDATE_ANNOUNCEMENT = gql`
  mutation UpdateAnnouncement($id: ID!, $input: UpdateAnnouncementInput!) {
    updateAnnouncement(id: $id, input: $input) {
      id
      title
      content
      pinned
      updatedAt
    }
  }
`;

export const DELETE_ANNOUNCEMENT = gql`
  mutation DeleteAnnouncement($id: ID!) {
    removeAnnouncement(id: $id)
  }
`;

export const TOGGLE_ANNOUNCEMENT_PIN = gql`
  mutation ToggleAnnouncementPin($id: ID!) {
    toggleAnnouncementPin(id: $id) {
      id
      pinned
    }
  }
`;
