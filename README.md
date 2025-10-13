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

**Properties**

<ins>_queryKey_</ins> : [string]
accepts an array of strings which helps with data caching

<ins>_queryFn_</ins> : () => Promise<any>
accepts a function which returns a promise. This function must handle the api calls, throw error and return response data.
This function has object meta, signal, querykey. Signal is required to abort the request.

<ins>_staleTime_</ins>: number
It will wait for that time in secs before sending the request again. By default it's 0 secs.

<ins>_gcTime_</ins>: number
How long the data in cache will be kept along. default it is 5mins

<ins>_enabled_</ins>: boolean
required to disable the query. When query is disabled, react query treats it as _isPending_ state.

**Return Object**

<ins>_data_</ins>: object
the returned data from function.

<ins>_isPending_</ins>: boolean
if the data fetching is ongoing. This is also true if the query is disabled using _enabled_ flag.

<ins>_isLoading_</ins>:
If the data fetching is loading. This will be false if query is disabled.

<ins>_isError_</ins>: boolean
if error occured

error: object
The error object.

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

### How caching works.

If we move to a different page/tab/window and come back to our page, we can see in the network tab a new request has been sent, however there is no change in the page. This is because tanstack query caches the data and shows the prev data while it fetches the new data. Once the new data fetch is done, it updates the content with the new data.
Note: images are cached by browser, tanstack query doesn't cache images.

This is done based on the _queryKey_ we added in the useQuery.

This behavior can be controlled by _staleTime_, to cache the data for a certain time, it will wait for that time before sending the request again. By default it's 0 secs.

When we add time in gcTime, it will remove the cache after this time. Hence when data fetch starts after this timer for the first time we will not see the cached content in page, instead we will see loader.

### Aborting request

The _queryFn_ function in useQuery accepts a function and the function has 3 defined paramaters by tanstack - meta, signal, queryKey.
We can pass this signal param in our request call and this will help us to abort the request when required.

### Disable Query

use _enabled_ property.
if the query is disabled the _isPending_ state is true, which will add incorrect loader if loader is placed based on this state, instead use _isLoading_ state for adding loaders.
