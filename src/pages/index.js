import React from "react";
import styled from "styled-components";
import { RecoilRoot } from "recoil";
import { Link } from "gatsby";
import Layout from "../components/layout/layout";
import SEO from "../components/seo";

import Hero from "../components/hero/hero";
import Intro from "../components/intro/intro";
import Clients from "../components/clients/clients";
import { Banner } from "../components/roadblock/banner";
import { Contact } from "../components/roadblock/contact";
import { ContainerDefault } from "../components/container/container";
import { SectionTitle } from "../components/type/heading";
import { accent, background, type } from "../theme";
import { services } from "../services";

export default function IndexPage(props) {
  return (
    <Layout location={props.location}>
      <RecoilRoot>
        <SEO
          title="British Female Voice-over Artist"
          pathname={props.location.pathname}
          description="British female voice-over artist Shirlie Randall has over 25 years’ experience in commercials, radio imaging, sponsorship, promotions, narration and e-learning."
        />
        <Hero
          lead="Shirlie Randall"
          sub="British female voice‑over artist for commercials, radio imaging, corporate narration and e‑learning."
          supporting="Warm, versatile and broadcast-ready, with over 25 years’ experience."
        />
        <TrustLine className="text-center">
          <Link to="/radio-sponsorship-promotions">
            Regular sponsorship and promotions voice for Global’s Smooth Radio
            Network
          </Link>{" "}
          · Trusted by Disney, Sky, NHS, Unilever and leading brands worldwide
        </TrustLine>
        <HomeServices>
          <ContainerDefault>
            <SectionTitle text="Voice-over services" />
            <ul>
              {services.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </ContainerDefault>
        </HomeServices>
        <Intro />
        <Clients />
        <Banner
          text="Always friendly, happy to help and a joy to work with"
          name="Jonathan Young"
          company="Producer, Capital FM"
        />
        <Contact />
      </RecoilRoot>
    </Layout>
  );
}

const HomeServices = styled.section`
  padding: 1.75rem 0;
  background: ${background.light};

  h2 {
    font-size: 1.65rem;
  }

  ul {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
    margin-top: 0.8rem;
  }

  a {
    display: flex;
    min-height: 44px;
    align-items: center;
    justify-content: center;
    padding: 0.35rem 0.9rem;
    border: 1px solid ${accent};
    border-radius: 1.5rem;
    background: white;
    color: ${type.default};
    text-align: center;
    font-weight: 500;

    &:hover,
    &:focus-visible {
      background: ${accent};
      text-decoration: underline;
    }
  }
`;

const TrustLine = styled.p`
  background: #f7c0c4;
  color: ${type.default};
  font-weight: 500;
  font-size: 15px;
  margin: 0;
  padding: 0.85rem 1rem;
  position: relative;
  z-index: 5;

  a {
    text-decoration: underline;
    text-underline-offset: 0.15em;
  }
`;
