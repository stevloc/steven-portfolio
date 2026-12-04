import React, { useEffect } from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './redesign.css';
import './friends.css';

export default function NotFound() {
  const path = window.location.pathname + window.location.search;

  useEffect(() => {
    document.title = '404 · Are you lost? · Steven Lo Cen';
  }, []);

  return (
    <main className="nf">
      <div className="nf-inner">
        <figure className="nf-meme">
          <img src="/assets/img/monkey-puppet-404.gif" width="220" height="292" alt="A monkey puppet nervously side-eyes the camera" />
          <span className="nf-code" aria-hidden="true">404</span>
        </figure>
        <h1>Are you sure you’re in the right place?</h1>
        <p className="nf-sub">
          Because <span className="nf-path">{path}</span> doesn’t exist. We checked. Twice. Then we just stared at it awkwardly.
        </p>

        <div className="nf-actions">
          <a className="button button-primary" href="/">Take me home <i aria-hidden="true" className="bi bi-house-door"></i></a>
          <a className="button button-secondary" href="/#work">Show me the projects <i aria-hidden="true" className="bi bi-arrow-right"></i></a>
        </div>
      </div>
    </main>
  );
}
