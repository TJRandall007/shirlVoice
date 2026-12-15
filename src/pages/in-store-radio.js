import React from "react";
import { Link } from "gatsby";
import { RecoilRoot } from "recoil";
import styled from "styled-components";

import Layout from "../components/layout/layout";
import Lead from "../components/lead/lead";
import SEO from "../components/seo";
import { ContainerDefault } from "../components/container/container";
import { SectionTitle } from "../components/type/heading";
import ContactActions from "../components/contact-actions/contact-actions";
import { Section } from "./audio-samples";
import {
  inStoreRadioAudioObject,
  inStoreRadioShowreel,
} from "../in-store-radio-showreel";

const quotationSubject = "In-store radio and retail quotation enquiry";
const auditionSubject = "In-store radio and retail custom audition";

export default function InStoreRadio({ location }) {
  return (
    <Layout location={location}>
      <SEO
        title="In-store Radio & Retail Voice-over"
        pathname="/in-store-radio"
        description="Shirlie Randall records British retail voice-over for in-store radio, supermarket advertising, retail announcements, seasonal campaigns and special offers."
        serviceName="In-store radio and retail voice-over"
        media={[inStoreRadioAudioObject]}
      />
      <Lead title="In-store Radio Voice-over" />
      <ContainerDefault>
        <Copy className="m-auto pt-8 lg:w-8/12 lg:text-lg">
          <p>
            I’m Shirlie Randall, a British female voice-over artist with over 25
            years’ experience. I regularly record in-store radio adverts and
            promotions for leading retailers and supermarkets across the UK.
          </p>
          <p>
            From special offers and product promotions to seasonal campaigns, I
            bring warmth, personality and energy to every read, adapting my
            delivery to suit the brand, audience and campaign.
          </p>
          <ContactActions compact quotationSubject={quotationSubject} />
        </Copy>
        <Showreel>
          <RecoilRoot>
            <Section left={true} {...inStoreRadioShowreel}>
              <p>
                Hear how I change pace and tone between upbeat retail reads and
                more conversational in-store messaging.
              </p>
            </Section>
          </RecoilRoot>
        </Showreel>
      </ContainerDefault>

      <ContainerDefault>
        <Copy className="m-auto py-12 lg:w-8/12 lg:text-lg">
          <SectionTitle text="Retail voice-over experience" classes="pb-6" />
          <p>
            My wider retail voice-over credits include Morrisons, Asda and
            Co-op. You can hear me on the My Morrisons explainer in my{" "}
            <Link to="/video-samples">video portfolio</Link>, or explore my{" "}
            <Link to="/commercial-voice-over">commercial voice-over work</Link>{" "}
            for campaigns running beyond the store.
          </p>
          <p>
            For supermarket advertising and retail announcements, I pace the
            read so shoppers can catch the product, offer or closing time
            clearly in a busy store.
          </p>
          <SectionTitle text="Studio and live direction" classes="pt-8 pb-6" />
          <p>
            I record in my broadcast-quality studio in Kent, using a Sennheiser
            MKH 416 in an acoustically treated room. You can direct me live via
            Source-Connect, Cleanfeed or Zoom. I can deliver WAV, MP3 or AIFF
            files to suit your production. See my{" "}
            <Link to="/studio">studio setup</Link>.
          </p>
          <SectionTitle
            text="Request a quote or custom audition"
            classes="pt-8 pb-6"
          />
          <p>
            For a quote, send me your script or word count, the number of
            versions, where and for how long the audio will run, and your
            deadline. If you’d like to hear how I’d read an offer or
            announcement before booking, ask me about a short custom audition.
          </p>
          <ContactActions
            compact
            quotationSubject={quotationSubject}
            auditionSubject={auditionSubject}
          />
          <p className="text-center">
            Hear more of my work in the{" "}
            <Link to="/audio-samples">voice-over demo library</Link>.
          </p>
        </Copy>
      </ContainerDefault>
    </Layout>
  );
}

const Copy = styled.div`
  p {
    margin-bottom: 1rem;
  }

  p a {
    text-decoration: underline;
  }
`;

const Showreel = styled.div`
  @media (min-width: 1024px) {
    section > div {
      padding-top: 0.5rem;
    }
  }

  @media (max-width: 640px) {
    section > div > div:first-child {
      padding-top: 0.5rem;
    }
  }
`;
