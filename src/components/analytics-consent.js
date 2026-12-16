import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Link } from "gatsby";
import styled from "styled-components";

import {
  consentKey,
  consentLifetime,
  readAnalyticsChoice,
  rememberAnalyticsChoice,
  startAnalytics,
  stopAnalytics,
} from "../analytics";
import { accent, background, border, type } from "../theme";

const AnalyticsConsent = createContext(null);

export function useAnalyticsConsent() {
  return useContext(AnalyticsConsent);
}

export function wrapRootElement({ element }) {
  return <ConsentProvider>{element}</ConsentProvider>;
}

function ConsentProvider({ children }) {
  const [choice, setChoice] = useState(undefined);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const heading = useRef(null);
  const settingsButton = useRef(null);

  useEffect(() => {
    function syncPreference() {
      const nextChoice = readAnalyticsChoice()?.choice ?? null;
      if (nextChoice === "accepted") startAnalytics();
      else stopAnalytics();
      setChoice(nextChoice);
    }

    function handleStorage(event) {
      if (event.key === consentKey || event.key === null) syncPreference();
    }

    function handlePageShow(event) {
      if (event.persisted) syncPreference();
    }

    syncPreference();
    window.addEventListener("storage", handleStorage);
    window.addEventListener("pageshow", handlePageShow);
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, []);

  useEffect(() => {
    if (settingsOpen) heading.current?.focus();
  }, [settingsOpen]);

  function openSettings(event) {
    settingsButton.current = event.currentTarget;
    setSettingsOpen(true);
  }

  function closeSettings() {
    setSettingsOpen(false);
    settingsButton.current?.focus();
  }

  function choose(nextChoice) {
    rememberAnalyticsChoice({
      choice: nextChoice,
      expires: Date.now() + consentLifetime,
    });
    if (nextChoice === "accepted") startAnalytics();
    else stopAnalytics();
    setChoice(nextChoice);
    closeSettings();
  }

  return (
    <AnalyticsConsent.Provider
      value={{ accepted: choice === "accepted", openSettings }}
    >
      {(choice === null || settingsOpen) && (
        <Panel
          aria-labelledby="analytics-cookie-heading"
          onKeyDown={(event) => {
            if (settingsOpen && event.key === "Escape") closeSettings();
          }}
        >
          <h2 id="analytics-cookie-heading" ref={heading} tabIndex={-1}>
            {settingsOpen ? "Cookie Settings" : "Analytics cookies"}
          </h2>
          <p>
            With your permission, I use Google Analytics to understand how
            people find the site and use the voice reels and enquiry links. You
            can change your choice in Cookie Settings.{" "}
            <Link to="/privacy#analytics">Privacy Notice</Link>
          </p>
          {settingsOpen && choice && (
            <p>Analytics cookies are {choice === "accepted" ? "on" : "off"}.</p>
          )}
          <Buttons>
            <button type="button" onClick={() => choose("accepted")}>
              Accept
            </button>
            <button type="button" onClick={() => choose("rejected")}>
              Reject
            </button>
            {settingsOpen && (
              <button type="button" onClick={closeSettings}>
                Close
              </button>
            )}
          </Buttons>
        </Panel>
      )}
      {children}
    </AnalyticsConsent.Provider>
  );
}

const Panel = styled.aside`
  position: fixed;
  z-index: 60;
  right: 1rem;
  bottom: calc(1rem + env(safe-area-inset-bottom, 0px));
  width: min(28rem, calc(100% - 2rem));
  max-height: calc(100dvh - 2rem - env(safe-area-inset-bottom, 0px));
  overflow: auto;
  padding: 1rem;
  background: ${background.light};
  color: ${type.default};
  border: 1px solid ${border.light};
  border-top: 4px solid ${accent};
  border-radius: 0.75rem;
  box-shadow: 0 8px 28px rgba(34, 40, 63, 0.2);
  font-size: 0.925rem;

  h2 {
    font: inherit;
    font-weight: 700;
  }

  p {
    margin: 0.35rem 0 0;
  }

  a {
    text-decoration: underline;
  }
`;

const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.75rem;

  button {
    flex: 1 0 0;
    min-height: 44px;
    color: ${type.default};
    border: 2px solid ${border.dark};
    border-radius: 200px;
    background: white;
    font: inherit;
    font-weight: 600;
    padding: 0.4rem 0.85rem;
  }

  button:hover,
  button:focus-visible {
    background: ${accent};
  }
`;
