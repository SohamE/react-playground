# Tanstack Query

## What is Tanstack Query?

A library that helps with sending HTTP requests & keeping frontend UI in sync.

## Features

### Basic configuration

To use the tanstack query features, we have to wrap the component with QueryClientProvider as such, and all the components inside will be able to use the query features.
Following wraps the complete project in app.js which is a good idea.

```
const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />;
    </QueryClientProvider>
  );
}
```

### useQuery

The useQuery hook allows us to fetch data with features like

1. caching
2. providing different states like isError, isLoading.
3. When user moves from our project to another tab/window, the fetch call re-runs to get updated values.

```
const { data, isPending, isError, error } = useQuery({
  queryKey: ["events"], // for caching the data.
  queryFn: fetchEvents, // accepts a promise.
});
```

a. queryKey accepts an array of strings which helps with data caching
b. queryFn accepts a function which returns a promise. This function must handle the api calls, throw error and return response data.

```
export async function fetchEvents() {
  const response = await fetch("http://localhost:3000/events");
  if (!response.ok) {
    const error = new Error("An error occurred while fetching the events");
    error.code = response.status;
    error.info = await response.json();
    throw error;
  }

  const { events } = await response.json();
  console.log(events);

  return events;
}
```
