import React, { Component } from 'react';
class ExampleComponent extends Component {
  constructor(props) {
    super(props); 
    this.state = {
        count: 0
    }
    }

    componentDidMount() {
        console.log("Component has mounted");
    }

    componentDidUpdate(prevProps, prevState) {
        console.log("Component has updated", { prevProps, prevState });
    }


    componentWillUnmount() {
        console.log("Component will unmount");
    }

    increment = () => {
        this.setState({ count: this.state.count + 1 });
    }

    decrement = () => {
        this.setState({ count: this.state.count - 1 });
    }

    render() {
        return (
            <div>
                <h2>Lifecycle Demo</h2>
                <p>Count: {this.state.count}</p>
                <button onClick={this.increment}>Increment</button>

                <button onClick={this.decrement}>Decrement</button>
            </div>
        );
    }
}
export default ExampleComponent;
