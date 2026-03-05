import { gql } from '@apollo/client';

export const CREATE_EVENT = gql`
  mutation CreateEvent($input: CreateEventInput!) {
    createEvent(input: $input) {
      id
      title
      description
      startDate
      endDate
      location
      club {
        id
        name
      }
    }
  }
`;

export const UPDATE_EVENT = gql`
  mutation UpdateEvent($id: ID!, $input: UpdateEventInput!) {
    updateEvent(id: $id, input: $input) {
      id
      title
      description
      startDate
      endDate
      location
    }
  }
`;

export const DELETE_EVENT = gql`
  mutation DeleteEvent($id: ID!) {
    removeEvent(id: $id)
  }
`;

export const RSVP_TO_EVENT = gql`
  mutation RsvpToEvent($eventId: ID!) {
    rsvpToEvent(eventId: $eventId) {
      id
      attendeeCount
      attendees {
        id
        fullName
        avatar
      }
    }
  }
`;

export const CANCEL_EVENT_RSVP = gql`
  mutation CancelEventRsvp($eventId: ID!) {
    cancelEventRsvp(eventId: $eventId) {
      id
      attendeeCount
      attendees {
        id
        fullName
        avatar
      }
    }
  }
`;
