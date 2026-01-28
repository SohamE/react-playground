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

## Data Fetching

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

**Configuration**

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

<ins>_error_</ins>: object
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

## Data Submission

### useMutation

This hook is used for data submission.

**Configuration**

<ins>_mutationFn_</ins> : () => Promise<any>
it accepts the function to submit data to api

<ins>_onSuccess_</ins> : () => void
function which will be called on success

<ins>_onMutate_</ins> : () => void
This will be called when mutate function is called, before response is fetched. It has access to the payload we send to the request.
This helps to change the cached data with the new data that is being sent. If the request failed this rollsback.

**Parameters**
<ins>_mutate_</ins> : (payload) => void
this mutate function is called when we want to send data with the parameters our function requires which we added in _mutationFn_

<ins>_isPending_</ins>: boolean

<ins>_isError_</ins>: boolean
if error occured

<ins>_error_</ins>: object
The error object.

### How to update data list when new data is added.

Due to caching if we create a new data, the data list would not update until the fetch query is run again on page refresh/move from other tab/ etc. Hence when we add new data for a certain type we have to invalidate the data type's cache.

The following example describes, when a new event is created, invalidate the cache for the query with query key ["events"]

```
const { mutate } = useMutation({
  mutationFn: createNewEvent,
  onSuccess: () => {
    queryClient.ivalidateQueries({queryKey: ["events"], exact: true, refetchType: "none"})
    navigate("/");
  }
})
```

if _exact_ is marked false, then all the query that includes the key "events" will be invalidated. Which is the right implementation ideally.

_refretchType_: none, this stops refetch the data immediately after invalidation, and the data is only fetched when api call happens.
By default when cache is invalidated tanstack query immediately refetches the latest data, which might not be needed.In scenarios like "deletion", once data is deleted we clear the cache and we don't need to refetch the same data.

### Optimistic update

```
const { mutate } = useMutation({
  mutationFn: updateEvent,
  onMutate: async (data) => {
    const newEvent = data.event;
    // make sure any other outgoing queries are cancelled with useQuery hook.
    await queryClient.cancelQueries({queryKey: ['events', params.id]});
    const previousEvent = queryClient.getQueryData(['events', params.id]);
    queryClient.setQueryData(['events', params.id ], newEvent);
    // the following will go to context in onError function
    return { previousEvent };
  },
  onError: (error, data, context) => {
    // rollback
    queryClient.setQueryData(['events', params.id], context.previousEvent);
  },
  // like finally block
  onSettled: () => {
    queryClient.invalidateQueries(['events', params.id]);
  }
});

function handleSubmit = (formData) => {
  mutate({ id: params.id, event: formData})
}
```

_onMutate_ function works when the call is send and before response is fetched by mutate function.

By default tanstack query updates the querydata and cache it once the response is received. But if we want to manipulate the data ourselves we can use _queryClient.setQueryData_ method.
In the above snippets whenever the mutate function is called we are updating the query data with the data that was sent. Rather than waiting till we get a response we are updating it immediately. And in case if the request ended in a failure, i.e. the update was unsuccessful, we have to rollback the data to previous state.
Using this implementation we didn't have to implement and Loading event and this made the user interaction snappy. This is called Optimistic update.

Note. the _data_ parameter received in _onMutate_ function is exactly same as the paramter we send when calling the _mutate_ function, in this case

```
data ----> { id: params.id, event: formData }
```

This will cancel all the queries sent with use queries having the following queryKey, adding this statement will help in removing decrepencies with data.

```
await queryClient.cancelQueries({queryKey: ['events', params.id]});
```

Example : Let us assume 2 queries are run one after other.

1. useQuery to get the event 1 data.
2. updateQuery to update the event 1 data.

while 1st call is still running -
in 2nd call, we are doing optimistic update and the data of the event 1 is updated to the new data. (update the page with new data)
Now the 1st call finishes - (updates the page with old data)
Now the 2nd call finishes - (updates the page with new data)
