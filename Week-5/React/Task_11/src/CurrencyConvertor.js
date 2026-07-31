import React, { Component } from 'react';

class CurrencyConvertor extends Component {
  constructor(props) {
    super(props);
    this.state = {
      amount: '',
      currency: ''
    };
  }

  handleSubmit = (e) => {
    e.preventDefault();

    const result = this.state.amount * 80;

    alert("Converting to Euro Amount is " + result);
  };

  render() {
    return (
      <div>
        <h1 style={{ color: 'green' }}>
          Currency Convertor!!!
        </h1>

        <form onSubmit={this.handleSubmit}>
          <label>Amount: </label>

          <input
            type="number"
            value={this.state.amount}
            onChange={(e) =>
              this.setState({ amount: e.target.value })
            }
          />

          <br />

          <label>Currency: </label>

          <input
            type="text"
            value={this.state.currency}
            onChange={(e) =>
              this.setState({ currency: e.target.value })
            }
          />

          <br />

          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}

export default CurrencyConvertor;