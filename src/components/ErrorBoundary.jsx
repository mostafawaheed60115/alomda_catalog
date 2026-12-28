import { Component } from 'react';
import { CONTACT, telLink } from '../config/store';

/** Last line of defence: a render error shows a message instead of a blank page. */
export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error('Catalog render error:', error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="grid min-h-screen place-items-center bg-mist p-6 text-center text-brand">
        <div className="max-w-md rounded-2xl bg-white p-8 shadow-float">
          <h1 className="text-2xl font-bold">حدث خطأ غير متوقع</h1>
          <p className="mt-2 text-brand/80">حدّث الصفحة، أو تواصل معنا مباشرة.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => location.reload()}
              className="rounded-xl bg-brand px-5 py-3 font-bold text-white shadow-edge-brand">تحديث الصفحة</button>
            <a href={telLink} dir="ltr" className="rounded-xl bg-brand-deep px-5 py-3 font-bold text-white shadow-edge-deep">{CONTACT.phone}</a>
          </div>
        </div>
      </main>
    );
  }
}
