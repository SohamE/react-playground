# Repository branch order

1. basic
2. basic-stateful-components
3. component-lifecycle
4. advanced-components
5. basic hooks
6. form
7. advanced state components

# React Redux

## Types of State

**Local State** - State belongs to a single component. Eg. listening to input, toggling show more details
**Cross Component State** - State affecting multiple components. Eg. open/close state of modal overlay.
**App Wide State** - State affecting the entire app. Eg. user authentication/ choose theme.

## Redux vs Context API

### Why use Redux over context api

**Disadvantages of React context**

1. Complex setup and management state. Lot of different states, creating different context provider, resulting into deep nesting of context Provider/JSX codes.This can be solved by having a large context having all states inside, but this is not ideal as it is difficult to manage.
2. The context api is performant.

### What is Redux

It's all about having a _Central Data Store_ for all states of entire application. Components subscribes to the _Central Data Store_, then they can get the slice of data store and they can use it.
Component never directly manipulate the data/states in _Central Data Store_, this data manipulation is done throught _Reducer_ and _dispatch actions_.

Components -

1. Central Data Store
2. Reducer
3. Component/Subscriber
4. dispatch Action

## How to use Redux

**Setup Reducer**

```
const counterReducer = (state = { counter: 0 }, action) => {
  switch (action.type) {
    case "increment":
      return {
        counter: state.counter + 1,
      };
    case "decrement":
      return {
        counter: state.counter - 1,
      };
    default:
      return {
        ...state,
      };
  }
};
```

The above describes all the actions and manipulation of the state.

**Setup Store**

```
const store = redux.createStore(counterReducer);

<Provider store={store}>
  <App />
</Provider>
```

The store must be created and wrapped around the component we want it's children to share states, root component in most cases.

**Setup Component/Subscriber**
If we are using Redux outside react project we can create a function and hook it to the store using the _subscribe_ function. When ever the store updates the function that subscribes to the store triggers.

```
const notifyMe = () => {
  console.log(store.getState());
}

store.subscribe(notifyMe)

```

If we are using a React project we use the library _react-redux_. This provides us the necessary hooks to make a react component subscribe to the store.
hooks. When the component is unmounted the library automatically clear the subcription.

1. useSelector - when we want a part of the store state.
2. useStore - when we want the complete store state.

```
const counter = useSelector((state) => state.counter);
```

**Setup dispatch Action**
In non react projects

```
store.dispatch()
```

In react project through _react-redux_ library.

```
const dispatch = useDispatch();

const incrementHandler = () => {
  dispatch({ type: "increment" });
};
```
