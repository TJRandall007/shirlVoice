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
import { accent, accentMuted, background, font, type } from "../theme";
import { services } from "../services";

export default function IndexPage(props) {
  return (
    <Layout location={props.location}>
      <RecoilRoot>
        <SEO
          title="British Female Voice-over Artist"
          pathname={props.location.pathname}
          description="Shirlie Randall is a British female voice-over artist with 25+ years’ experience. Human voice-over for commercials, radio imaging, narration and e-learning."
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
        <PersonalApproach aria-labelledby="personal-approach-heading">
          <ContainerDefault>
            <PersonalCopy>
              <h2 id="personal-approach-heading">
                A real voice. A personal approach.
              </h2>
              <p>
                For me, voice-over has always been about much more than simply
                reading a script. It's understanding what you're trying to say,
                who you're talking to and how you want them to feel.
              </p>
              <p>
                Sometimes it's the smallest things that make the biggest
                difference. A little warmth, a change of pace, a subtle touch of
                humour or knowing when to give a line room to breathe.
              </p>
              <p>
                Having worked with producers, broadcasters and brands for over
                25 years, I understand how important it is to get those details
                right. I love working with clients, taking direction and
                exploring different ways to deliver a script until it feels just
                right.
              </p>
              <p>
                Every voice-over is personally performed and recorded by me in
                my professional studio.
              </p>
              <p>
                If you've got a project in mind,{" "}
                <Link to="/contact">I'd love to hear about it.</Link>
              </p>
            </PersonalCopy>
          </ContainerDefault>
        </PersonalApproach>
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

const PersonalApproach = styled.section`
  background: ${accentMuted}55;
  color: ${type.default};
  padding: clamp(2rem, 5vw, 3.75rem) 0;
`;

const PersonalCopy = styled.div`
  max-width: 40rem;
  margin: 0 auto;

  h2 {
    font-family: ${font.sans.family};
    font-weight: ${font.sans.weight};
    font-size: clamp(1.875rem, 4vw, 2.625rem);
    line-height: 1.12;
    margin-bottom: 1.15rem;

    &::before {
      content: "";
      display: block;
      width: 2.5rem;
      height: 0.25rem;
      margin-bottom: 0.9rem;
      background: ${accent};
    }
  }

  p {
    line-height: 1.65;
  }

  p + p {
    margin-top: 0.9rem;
  }

  a {
    text-decoration: underline;
    text-decoration-color: ${type.link};
    text-underline-offset: 0.18em;

    &:hover,
    &:focus-visible {
      text-decoration-color: currentColor;
    }
  }
`;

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
