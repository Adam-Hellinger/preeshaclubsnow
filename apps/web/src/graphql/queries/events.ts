import { gql } from '@apollo/client';

export const GET_EVENTS = gql`
  query GetEvents($clubId: ID) {
    events(clubId: $clubId) {
      id
      title
      description
      startDate
      endDate
      location
      attendeeCount
      club {
        id
        name
        image
      }
      createdBy {
        id
        fullName
      }
    }
  }
`;

export const GET_UPCOMING_EVENTS = gql`
  query GetUpcomingEvents($limit: Int) {
    upcomingEvents(limit: $limit) {
      id
      title
      description
      startDate
      endDate
      location
      attendeeCount
      club {
        id
        name
        image
      }
    }
  }
`;

export const GET_EVENTS_BY_DATE_RANGE = gql`
  query GetEventsByDateRange($startDate: DateTime!, $endDate: DateTime!) {
    eventsByDateRange(startDate: $startDate, endDate: $endDate) {
      id
      title
      description
      startDate
      endDate
      location
      club {
        id
        name
        image
      }
    }
  }
`;

export const GET_EVENT = gql`
  query GetEvent($id: ID!) {
    event(id: $id) {
      id
      title
      description
      startDate
      endDate
      location
      attendeeCount
      club {
        id
        name
        image
      }
      createdBy {
        id
        fullName
        avatar
      }
      attendees {
        id
        firstName
        lastName
        avatar
        fullName
      }
    }
  }
`;
