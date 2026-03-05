import { gql } from '@apollo/client';

export const UPDATE_USER = gql`
  mutation UpdateUser($id: ID!, $input: UpdateUserInput!) {
    updateUser(id: $id, input: $input) {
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
      mfaEnabled
    }
  }
`;
