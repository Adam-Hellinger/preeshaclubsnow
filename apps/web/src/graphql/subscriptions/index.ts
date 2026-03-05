import { gql } from '@apollo/client';

export const MESSAGE_RECEIVED = gql`
  subscription MessageReceived($chatRoomId: ID!) {
    messageReceived(chatRoomId: $chatRoomId) {
      id
      content
      createdAt
      sender {
        id
        firstName
        lastName
        avatar
        fullName
      }
    }
  }
`;

export const ANNOUNCEMENT_CREATED = gql`
  subscription AnnouncementCreated($clubId: ID) {
    announcementCreated(clubId: $clubId) {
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
