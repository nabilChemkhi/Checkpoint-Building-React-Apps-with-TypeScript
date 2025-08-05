import React, { Component } from "react";

// Step 1: Define an interface for component state
interface CounterState {
  count: number;
}

// Step 2: Extend Component with props and state types
// Since no props, use empty object {} for props
class Counter extends Component<{}, CounterState> {
  // Step 3: Initialize state with proper type
  state: CounterState = {
    count: 0,
  };

  // Step 4: Create increment method with proper typing
  increment = (): void => {
    // Update state using setState with new count value
    this.setState({ count: this.state.count + 1 });
  };

  // Step 5: Render method returns JSX
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
