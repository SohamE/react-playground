### Class Component

## How to define class components?

```
export class TodoListClass extends React.Component {
  render() {
    return (
      <ul>
        <li>Item 1</li>
        <li>Item 2</li>
        <li>Item 3</li>
      </ul>
    );
  }
}
```

## How to use props

```
export class TodoListClass extends React.Component {
  render() {
    return (
      <>
        <h1>{this.props.name}</h1>
        <ul>
          <li>Item 1</li>
          <li>Item 2</li>
          <li>Item 3</li>
        </ul>
        <div>{this.props.children}</div>
      </>
    );
  }
}
```

## How to use State.

we have to initialize state in constructor using _this.state_ . And if we want to update the state we have to use _this.setState_ function. This state will only work on scope where _this_ is added. To make sure our custom function has this this property use _bind_. Example in App.js file.

# How setState affect other state properties

When we use this.setState in class component, this will update only the state property that is being updated in the this.setState method and other properties of the state will remain as is.

```
this.state = {
  name: "Dan",
  age: "27",
};

this.setState({name: "Seth"})

```

The above will only update the name to Seth and keep age as 27. This will not replace the whole object which is the default behavior when we use useState() in functional components.

# Update state based on prev state

```
increaseAge() {
  this.setState((currentState) => {
    return { age: currentState.age + 1 };
  });
}
```

## Lifecycle methods

# componentDidMount

This is called when component is mounted

# componentWillUnmount

This is called when component is unmounted

# componentDidUpdate

This is called everytime any of the state change happens for any state objects.
parameters :

- prevProps
- prevState
- snapshot

To check which state has changed we have to do following

```
  componentDidUpdate(prevProps, prevState) {
  if (prevState.name != this.state.name) {
    console.log("Name has changed");
  }
}
```

More info in App.js file
