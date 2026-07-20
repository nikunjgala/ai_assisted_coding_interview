import { ApolloClient, InMemoryCache } from "@apollo/client";
import { getBackendUrl } from "~/lib/backend-url";

export const client = new ApolloClient({
  uri: getBackendUrl(8080, "graphql"),
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: "no-cache",
      errorPolicy: "all",
    },
    query: {
      fetchPolicy: "no-cache",
      errorPolicy: "all",
    },
  },
}); 