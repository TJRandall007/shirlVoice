import React from "react";
import { Link } from "gatsby";
import styled from "styled-components";

import { ContainerDefault } from "../container/container";
import { useAnalyticsConsent } from "../analytics-consent";
import { background } from "../../theme";

export default function Footer() {
  const { openSettings } = useAnalyticsConsent();
  return (
    <FooterContainer className="py-4">
      <ContainerDefault>
        <FooterDetails>
          <span>© {new Date().getFullYear()} Shirlie Randall</span>
          <Link to="/privacy">Privacy Notice</Link>
          <button type="button" onClick={openSettings}>
            Cookie Settings
          </button>
        </FooterDetails>
      </ContainerDefault>
    </FooterContainer>
  );
}

const FooterContainer = styled.footer`
  color: white;
  background: ${background.dark};
  display: block;
`;

const FooterDetails = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.25rem 1rem;

  a,
  button {
    color: inherit;
    font-size: 0.875rem;
    text-decoration: underline;
    text-underline-offset: 0.15em;
  }
`;
