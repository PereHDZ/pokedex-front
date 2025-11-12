export const fetchAPI = async <T = any>(
  query: string,
  variables?: Record<string, any>,
): Promise<T> => {
  const body = variables ? { query, variables } : { query };

  const response = await fetch(import.meta.env.VITE_GRAPHQL_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    console.error(`❌ Network error: ${response.status} ${response.statusText}`);
    throw new Error(`Network error: ${response.status} ${response.statusText}`);
  }

  const json = await response.json();

  if (json.errors?.length) {
    console.error('❌ GraphQL Errors:', json.errors);
    throw new Error(json.errors[0].message);
  }

  return json.data as T;
};
