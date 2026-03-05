import { gql } from '@apollo/client';

export const GET_MY_CHAT_ROOMS = gql`
  query GetMyChatRooms {
    myChatRooms {
      id
      name
      type
      createdAt
      participants {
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

export const GET_CHAT_ROOM = gql`
  query GetChatRoom($id: ID!) {
    chatRoom(id: $id) {
      id
      name
      type
      participants {
        id
        firstName
        lastName
        avatar
        fullName
      }
      messages {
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
  }
`;

export const GET_MESSAGES = gql`
  query GetMessages($chatRoomId: ID!, $limit: Int, $offset: Int) {
    messages(chatRoomId: $chatRoomId, limit: $limit, offset: $offset) {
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

export const GET_MESSAGEABLE_USERS = gql`
  query GetMessageableUsers {
    messageableUsers {
      id
      firstName
      lastName
      avatar
      displayName
    }
  }
`;
