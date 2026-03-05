import { gql } from '@apollo/client';

export const GET_CURRENT_USER = gql`
  query GetCurrentUser {
    currentUser {
      id
      email
      firstName
      lastName
      avatar
      role
      fullName
      emailVerified
      mfaEnabled
    }
  }
`;

export const GET_ME = gql`
  query GetMe {
    me {
      id
      email
      firstName
      lastName
      avatar
      role
      fullName
      displayName
      pronouns
      bio
      major
      graduationYear
      linkedIn
      instagram
      website
      showEmail
      showPronouns
      showMajor
      showGraduationYear
      showSocials
      emailVerified
      mfaEnabled
    }
  }
`;

export const GET_USER = gql`
  query GetUser($id: ID!) {
    user(id: $id) {
      id
      email
      firstName
      lastName
      avatar
      role
      fullName
      displayName
      pronouns
      bio
      major
      graduationYear
      linkedIn
      instagram
      website
      showEmail
      showPronouns
      showMajor
      showGraduationYear
      showSocials
      clubMemberships {
        id
        role
        joinedAt
        club {
          id
          name
          image
        }
      }
    }
  }
`;

export const GET_PUBLIC_PROFILE = gql`
  query GetPublicProfile($id: ID!) {
    publicProfile(id: $id) {
      id
      email
      firstName
      lastName
      avatar
      role
      fullName
      displayName
      pronouns
      bio
      major
      graduationYear
      linkedIn
      instagram
      website
      clubMemberships {
        id
        role
        joinedAt
        club {
          id
          name
          image
        }
      }
    }
  }
`;
