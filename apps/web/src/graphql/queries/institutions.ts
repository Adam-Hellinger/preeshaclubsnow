import { gql } from '@apollo/client';

export const GET_INSTITUTIONS = gql`
  query GetInstitutions {
    institutions {
      id
      name
      slug
      description
      logo
      isActive
      memberCount
      clubCount
    }
  }
`;

export const GET_INSTITUTION = gql`
  query GetInstitution($id: ID!) {
    institution(id: $id) {
      id
      name
      slug
      description
      logo
      domain
      isActive
      restrictClubsToMembers
      memberCount
      clubCount
      members {
        id
        role
        status
        requestedAt
        approvedAt
        user {
          id
          email
          firstName
          lastName
          avatar
        }
      }
      clubs {
        id
        name
        description
        image
        category
        memberCount
      }
    }
  }
`;

export const GET_INSTITUTION_BY_SLUG = gql`
  query GetInstitutionBySlug($slug: String!) {
    institutionBySlug(slug: $slug) {
      id
      name
      slug
      description
      logo
      domain
      isActive
      restrictClubsToMembers
      memberCount
      clubCount
      members {
        id
        role
        status
        requestedAt
        approvedAt
        user {
          id
          email
          firstName
          lastName
          avatar
        }
      }
      clubs {
        id
        name
        description
        image
        category
        memberCount
      }
    }
  }
`;

export const GET_MY_INSTITUTIONS = gql`
  query GetMyInstitutions {
    myInstitutions {
      id
      name
      slug
      description
      logo
      isActive
      memberCount
      clubCount
    }
  }
`;

export const GET_PENDING_INSTITUTIONS = gql`
  query GetPendingInstitutions {
    pendingInstitutions {
      id
      name
      slug
      description
      logo
      domain
      status
      createdAt
      createdById
      createdBy {
        id
        email
        firstName
        lastName
      }
      memberCount
      clubCount
    }
  }
`;

export const GET_MY_INSTITUTION_REQUESTS = gql`
  query GetMyInstitutionRequests {
    myInstitutionRequests {
      id
      name
      slug
      description
      logo
      status
      rejectionReason
      createdAt
      memberCount
      clubCount
    }
  }
`;

export const GET_PENDING_INSTITUTION_REQUESTS = gql`
  query GetPendingInstitutionRequests($institutionId: ID!) {
    pendingInstitutionRequests(institutionId: $institutionId) {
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
