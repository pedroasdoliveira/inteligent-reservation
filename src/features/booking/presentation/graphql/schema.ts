export const typeDefs = /* GraphQL */ `
  enum BookingStatus {
    PENDING
    AWAITING_APPROVAL
    CONFIRMED
    COMPLETED
    CANCELLED
    EXPIRED
  }

  type TimeSlot {
    startAt: String!
    endAt: String!
    durationMinutes: Int!
  }

  type Booking {
    id: ID!
    clientId: ID!
    providerId: ID!
    startAt: String!
    endAt: String!
    slot: TimeSlot!
    status: BookingStatus!
    expiresAt: String
    notes: String
    createdAt: String!
    updatedAt: String!
  }

  input CreateBookingInput {
    clientId: ID!
    providerId: ID!
    startAt: String!
    endAt: String!
    notes: String
  }

  type Query {
    booking(id: ID!): Booking
    health: String!
  }

  type Mutation {
    createBooking(input: CreateBookingInput!): Booking!
  }
`;
