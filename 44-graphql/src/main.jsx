import React from 'react'
import ReactDOM from 'react-dom/client'
import { ApolloClient, InMemoryCache, ApolloProvider, HttpLink, from } from '@apollo/client'
import { onError } from '@apollo/client/link/error'
import App from './App'

const httpLink = new HttpLink({
  uri: import.meta.env.VITE_GRAPHQL_URL || 'https://graphqlzero.almansi.me/api',
})

const errorLink = onError(({ graphQLErrors, networkError }) => {
  if (graphQLErrors)
    graphQLErrors.forEach(({ message, locations, path }) =>
      console.error(`[GraphQL error]: Message: ${message}, Location: ${locations}, Path: ${path}`)
    )
  if (networkError) console.error(`[Network error]: ${networkError}`)
})

const cache = new InMemoryCache({
  typePolicies: {
    Query: {
      fields: {
        users: {
          keyArgs: false,
          merge(existing, incoming) {
            if (!existing) return incoming
            return {
              ...incoming,
              data: [...(existing.data || []), ...(incoming.data || [])],
            }
          },
        },
        posts: {
          keyArgs: false,
          merge(existing, incoming) {
            if (!existing) return incoming
            return {
              ...incoming,
              data: [...(existing.data || []), ...(incoming.data || [])],
            }
          },
        },
        tasks: {
          keyArgs: ['filter'],
          merge(existing, incoming) {
            if (!existing) return incoming
            return {
              ...incoming,
              data: [...(existing.data || []), ...(incoming.data || [])],
            }
          },
        },
      },
    },
  },
})

const client = new ApolloClient({
  link: from([errorLink, httpLink]),
  cache,
  connectToDevTools: true,
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ApolloProvider client={client}>
      <App />
    </ApolloProvider>
  </React.StrictMode>
)
