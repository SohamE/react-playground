import React from "react";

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
