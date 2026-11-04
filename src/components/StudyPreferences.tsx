"use client";

import { useEffect, useState } from "react";

const preferenceKey = "tigris:cookie-consent";

export function StudyPreferences() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(preferenceKey);
      setVisible(saved !== "accepted" && saved !== "rejected");
    } catch {
      // Storage can be unavailable in a private browsing session.
    }
  }, []);

  function choose(value: "accepted" | "rejected") {
    setVisible(false);
    try {
      localStorage.setItem(preferenceKey, value);
    } catch {
      // The visitor's choice still applies to this page.
    }
  }

  return (
    <>
      <aside
        className="loro-study-badge"
        aria-label="Loro Labs study attribution"
      >
        <a
          href="https://lorolabs.ai/book?source=tigris"
          target="_blank"
          rel="noopener noreferrer"
        >
          A Loro Labs study · Arrange a private consultation ↗
        </a>
        <button
          id="loro-study-preferences"
          type="button"
          onClick={() => setVisible(true)}
        >
          Cookie preferences
        </button>
      </aside>
      <aside
        id="loro-study-consent"
        className="loro-study-consent"
        aria-label="Optional analytics cookies"
        hidden={!visible}
      >
        <p>
          Allow optional analytics and advertising measurement for this
          independent study? The fictional viewing form is a demo, not a Loro
          sales enquiry.
        </p>
        <div>
          <button
            id="loro-study-reject"
            type="button"
            onClick={() => choose("rejected")}
          >
            Reject
          </button>
          <button
            id="loro-study-accept"
            type="button"
            onClick={() => choose("accepted")}
          >
            Accept
          </button>
        </div>
      </aside>
    </>
  );
}
