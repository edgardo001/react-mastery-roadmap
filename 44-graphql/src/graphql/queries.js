import { gql } from '@apollo/client'

export const GET_USERS = gql`
  query GetUsers($options: PageQueryOptions) {
    users(options: $options) {
      data {
        id
        name
        username
        email
        phone
        website
        address {
          street
          city
          zipcode
        }
        company {
          name
          catchPhrase
        }
      }
      meta {
        totalCount
      }
    }
  }
`

export const GET_USER = gql`
  query GetUser($id: ID!) {
    user(id: $id) {
      id
      name
      username
      email
      phone
      website
      address {
        street
        suite
        city
        zipcode
      }
      company {
        name
        catchPhrase
        bs
      }
      posts {
        data {
          id
          title
          body
        }
      }
    }
  }
`

export const GET_POSTS = gql`
  query GetPosts($options: PageQueryOptions) {
    posts(options: $options) {
      data {
        id
        title
        body
        user {
          id
          name
        }
      }
      meta {
        totalCount
      }
    }
  }
`

export const GET_POST = gql`
  query GetPost($id: ID!) {
    post(id: $id) {
      id
      title
      body
      user {
        id
        name
        username
      }
    }
  }
`

export const GET_TASKS = gql`
  query GetTasks($options: PageQueryOptions) {
    todos(options: $options) {
      data {
        id
        title
        completed
        user {
          id
          name
        }
      }
      meta {
        totalCount
      }
    }
  }
`
