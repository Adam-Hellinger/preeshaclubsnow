import { gql } from '@apollo/client';

export const SEND_MESSAGE = gql`
  mutation SendMessage($input: SendMessageInput!) {
    sendMessage(input: $input) {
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
      chatRoom {
        id
        name
      }
    }
  }
`;

export const CREATE_CHAT_ROOM = gql`
  mutation CreateChatRoom($input: CreateChatRoomInput!) {
    createChatRoom(input: $input) {
      id
      name
      type
      participants {
        id
        fullName
        avatar
      }
    }
  }
`;

export const GET_OR_CREATE_DIRECT_CHAT = gql`
  mutation GetOrCreateDirectChat($userId: ID!) {
    getOrCreateDirectChat(userId: $userId) {
      id
      name
      type
      participants {
        id
        fullName
        avatar
      }
    }
  }
`;

export const LEAVE_CHAT_ROOM = gql`
  mutation LeaveChatRoom($chatRoomId: ID!) {
    leaveChatRoom(chatRoomId: $chatRoomId)
  }
`;

export const DELETE_MESSAGE = gql`
  mutation DeleteMessage($id: ID!) {
    deleteMessage(id: $id)
  }
`;
