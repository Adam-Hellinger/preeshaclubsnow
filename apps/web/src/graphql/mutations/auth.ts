import { gql } from '@apollo/client';

export const LOGIN = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      accessToken
      refreshToken
      mfaRequired
      mfaToken
      user {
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
  }
`;

export const REGISTER = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      accessToken
      refreshToken
      mfaRequired
      mfaToken
      user {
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
  }
`;

export const VERIFY_MFA = gql`
  mutation VerifyMfa($mfaToken: String!, $code: String!) {
    verifyMfa(mfaToken: $mfaToken, code: $code) {
      accessToken
      refreshToken
      mfaRequired
      user {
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
  }
`;

export const RESEND_MFA_CODE = gql`
  mutation ResendMfaCode($mfaToken: String!) {
    resendMfaCode(mfaToken: $mfaToken)
  }
`;

export const RESEND_VERIFICATION_EMAIL = gql`
  mutation ResendVerificationEmail {
    resendVerificationEmail
  }
`;

export const REFRESH_TOKEN = gql`
  mutation RefreshToken($refreshToken: String!) {
    refreshToken(refreshToken: $refreshToken) {
      accessToken
      refreshToken
      mfaRequired
      user {
        id
        email
        firstName
        lastName
        avatar
        role
        emailVerified
        mfaEnabled
      }
    }
  }
`;
