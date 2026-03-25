import { introspection } from './graphql-env'
import { ResultOf, initGraphQLTada, readFragment } from 'gql.tada'
import { print } from 'graphql'
import type { DocumentNode, GraphQLError } from 'graphql'

type OperationVariables = Record<string, unknown>

interface TypedDocumentNode<
  TResult = { [key: string]: unknown },
  TVariables = { [key: string]: unknown },
> extends DocumentNode {
  __apiType?: (variables: TVariables) => TResult
}

const sendRequest = async ({
  query,
  variables,
}: {
  query?: string
  variables?: OperationVariables
}) => {
  const cacheTTL = Number(process.env.CACHE_TTL || 0) // cache mins

  const res = await fetch(`${process.env.API_URL}/graphql`, {
    method: 'POST',
    body: JSON.stringify({
      query,
      variables,
    }),
    headers: {
      Authorization: `Bearer ${process.env.API_KEY}`,
      'Content-Type': 'application/json',
    },
    next: { revalidate: 60 * cacheTTL },
  })

  const data = await res.json()

  if (data.errors) {
    throw new Error(data.errors.map((e: GraphQLError) => e.message))
  }

  return data.data
}

export const graphql = initGraphQLTada<{
  introspection: introspection
  scalars: { DateTime: string; Date: string; JSON: string[] }
}>()

export const query = <R, V>(
  q: TypedDocumentNode<R, V>,
  v?: OperationVariables,
): Promise<R> => {
  return sendRequest({ query: print(q), variables: v })
}

export const mutate = async <R, V>(
  m: TypedDocumentNode<R, V>,
  v?: OperationVariables,
): Promise<R | null | undefined> => {
  return sendRequest({ query: print(m), variables: v })
}

export const parseFragment = <R, V>(
  fragment: TypedDocumentNode<R, V>,
  data: object,
) => {
  return readFragment(fragment, data as ResultOf<typeof fragment>)
}

export type { FragmentOf, ResultOf, VariablesOf } from 'gql.tada'
