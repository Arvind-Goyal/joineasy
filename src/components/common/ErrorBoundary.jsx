import { Component } from "react";
import { AlertTriangle } from "lucide-react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Application error:", error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen bg-[#FAFAFA] flex items-center justify-center px-5">
          <section
            className="max-w-md w-full text-center bg-white border border-[#EAEAEA] rounded-md px-6 py-12"
            role="alert"
          >
            <AlertTriangle size={34} className="mx-auto text-red-500 mb-4" />
            <h1 className="text-xl font-semibold text-gray-900">
              Something went wrong
            </h1>
            <p className="text-sm text-gray-500 mt-3 leading-relaxed">
              An unexpected error occurred. Reload the page or try signing in again.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-6 px-4 py-2.5 rounded-md bg-[#7655A6] text-white text-sm font-medium hover:bg-[#65458F]"
            >
              Reload page
            </button>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}
