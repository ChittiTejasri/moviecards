
import React, { Component } from 'react';
export default class StateEx extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "Hero"
    };
  }
  handleName = () => {
    this.setState({
      name: "Zero"
    });
  };
  render() {
    return (
      <div>
        <h1>StateEx</h1>
        <h3>My Name: {this.state.name}</h3>
        <button onClick={this.handleName}>
          Change Name
        </button>
      </div>
    );
  }
}
