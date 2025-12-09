import React from "react";
import { TodoListClass } from "./components/TodoListClass";

class App extends React.Component {
  constructor(props) {
    super(props); // always do

    this.state = {
      name: "Dan",
      age: 27,
    };

    this.handleDocumentClick = () => {
      console.log(this.state.name);
    };

    // This makes sure the method has the this property binded.
    this.increaseAge = this.increaseAge.bind(this);
  }

  // This does not have access to the parent _this_ by default.
  increaseAge() {
    this.setState((currentState) => {
      return { age: currentState.age + 1 };
    });
  }

  componentDidMount() {
    console.log("mount");
  }

  // This will trigger for every state updates. This does not get called when component mounts/unmounts.
  componentDidUpdate(prevProps, prevState) {
    if (prevState.name != this.state.name) {
      console.log("Name has changed");
      // Make sure old handler is removed before adding new.
      document.removeEventListener("click", this.handleDocumentClick);
      // if we are passing an function like this in eventlistener, no matter how many time we add this function this will add once.
      document.addEventListener("click", this.handleDocumentClick);
      // If we add like this, it will add new event listener everytime the name changes.
      // document.addEventListener("click", () => {
      //   console.log(this.state.name);
      // });
    }
  }

  componentWillUnmount() {
    console.log("Unmount");
    // Make sure the document click is removed when component is unmounted
    document.removeEventListener("click", this.handleDocumentClick);
  }

  render() {
    // This captures the "this" value from surrounding scope.
    const handleClick1 = () => {
      this.setState({ name: "Sally" });
    };

    // Normal function has seperate "this" of its own which does not has the parent "this".
    function handleClick2() {
      this.setState({ name: "Seth" });
    }

    // Hence we have to bind the parent this to the function
    handleClick2 = handleClick2.bind(this);

    return (
      <>
        <h1 onClick={handleClick2}>
          Hi {this.state.name}, Age {this.state.age}
        </h1>
        <input
          type="text"
          value={this.state.name}
          onChange={(e) => this.setState({ name: e.target.value })}
        />
        <button onClick={this.increaseAge}>Increase Age</button>
        <TodoListClass name="List Items">
          <p>This is a paragraph</p>
        </TodoListClass>
      </>
    );
  }
}

export default App;
