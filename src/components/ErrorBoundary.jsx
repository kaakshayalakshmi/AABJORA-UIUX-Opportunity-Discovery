import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (this.state.failed) return <main className="shell placeholder-page"><div className="state-card" role="alert"><h1>We couldn’t load this page</h1><p>Please try reloading or return to the home page.</p><a className="button button-secondary" href="/">Return home</a></div></main>;
    return this.props.children;
  }
}
