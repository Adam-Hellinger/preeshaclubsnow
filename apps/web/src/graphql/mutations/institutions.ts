import { gql } from '@apollo/client';

export const CREATE_INSTITUTION = gql`
  mutation CreateInstitution($input: CreateInstitutionInput!) {
    createInstitution(input: $input) {
      id
      name
      slug
      description
      logo
      domain
      isActive
      status
    }
  }
`;

export const APPROVE_INSTITUTION = gql`
  mutation ApproveInstitution($id: ID!) {
    approveInstitution(id: $id) {
      id
      name
      status
      reviewedAt
    }
  }
`;

export const REJECT_INSTITUTION = gql`
  mutation RejectInstitution($id: ID!, $reason: String!) {
    rejectInstitution(id: $id, reason: $reason) {
      id
      name
      status
      rejectionReason
      reviewedAt
    }
  }
`;

export const UPDATE_INSTITUTION = gql`
  mutation UpdateInstitution($input: UpdateInstitutionInput!) {
    updateInstitution(input: $input) {
      id
      name
      slug
      description
      logo
      domain
      isActive
      restrictClubsToMembers
    }
  }
`;

export const DELETE_INSTITUTION = gql`
  mutation DeleteInstitution($id: ID!) {
    deleteInstitution(id: $id)
  }
`;

export const REQUEST_TO_JOIN_INSTITUTION = gql`
  mutation RequestToJoinInstitution($institutionId: ID!) {
    requestToJoinInstitution(institutionId: $institutionId) {
      id
      role
      status
      requestedAt
    }
  }
`;

export const APPROVE_INSTITUTION_MEMBER = gql`
  mutation ApproveInstitutionMember($institutionId: ID!, $userId: ID!) {
    approveInstitutionMember(institutionId: $institutionId, userId: $userId) {
      id
      role
      status
      approvedAt
      user {
        id
        firstName
        lastName
        email
      }
    }
  }
`;

export const REJECT_INSTITUTION_MEMBER = gql`
  mutation RejectInstitutionMember($institutionId: ID!, $userId: ID!) {
    rejectInstitutionMember(institutionId: $institutionId, userId: $userId) {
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

export const UPDATE_INSTITUTION_MEMBER_ROLE = gql`
  mutation UpdateInstitutionMemberRole($institutionId: ID!, $userId: ID!, $role: InstitutionMemberRole!) {
    updateInstitutionMemberRole(institutionId: $institutionId, userId: $userId, role: $role) {
      id
      role
      user {
        id
        firstName
        lastName
      }
    }
  }
`;

export const REMOVE_INSTITUTION_MEMBER = gql`
  mutation RemoveInstitutionMember($institutionId: ID!, $userId: ID!) {
    removeInstitutionMember(institutionId: $institutionId, userId: $userId)
  }
`;

export const LEAVE_INSTITUTION = gql`
  mutation LeaveInstitution($institutionId: ID!) {
    leaveInstitution(institutionId: $institutionId)
  }
`;
