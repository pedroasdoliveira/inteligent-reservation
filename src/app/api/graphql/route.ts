import { createSchema, createYoga } from "graphql-yoga";
import type { NextRequest } from "next/server";
import { resolvers } from "@/features/booking/presentation/graphql/resolvers";
import { typeDefs } from "@/features/booking/presentation/graphql/schema";

const yoga = createYoga({
  schema: createSchema({
    typeDefs,
    resolvers,
  }),
  graphqlEndpoint: "/api/graphql",
  fetchAPI: { Response },
});

async function handler(request: NextRequest) {
  return yoga(request);
}

export { handler as GET, handler as POST };
