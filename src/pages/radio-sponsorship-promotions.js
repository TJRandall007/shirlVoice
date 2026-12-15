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
import { Banner } from "../components/roadblock/banner";
import { Section } from "./audio-samples";
import {
  smoothRadioAudioObject,
  smoothRadioShowreel,
} from "../smooth-radio-showreel";

const quotationSubject = "Radio sponsorship and promotions quotation enquiry";
const auditionSubject = "Radio sponsorship and promotions custom audition";

export default function RadioSponsorshipPromotions({ location }) {
  return (
    <Layout location={location}>
      <SEO
        title="Radio Sponsorship & Promotions Voice-over"
        pathname="/radio-sponsorship-promotions"
        description="British voice-over artist Shirlie Randall records radio sponsorship credits, programme trails and on-air promotions. Hear her showreel for Global’s Smooth Radio Network."
        serviceName="Radio sponsorship and promotions voice-over"
        media={[smoothRadioAudioObject]}
      />
      <Lead title="Radio Sponsorship & Promotions" />
      <ContainerDefault>
        <Copy className="m-auto pt-8 lg:w-8/12 lg:text-lg">
          <p>
            As a regular voice on Global’s Smooth Radio Network, I voice
            sponsorship credits, programme trails and on-air promotions. I bring
            over 25 years’ voice-over experience, with radio work spanning more
            than 25 UK stations.
          </p>
          <p>
            I record for radio networks and producers who need a warm, confident
            read for a sponsor credit, presenter promo or on-air campaign. A
            sponsorship credit connects a brand with a programme. A trail gives
            listeners a reason to tune in. I shape the pace and emphasis around
            what each script needs to do.
          </p>
          <ContactActions compact quotationSubject={quotationSubject} />
        </Copy>
        <Showreel>
          <RecoilRoot>
            <Section
              left={true}
              {...smoothRadioShowreel}
              id="smooth-radio-sponsorship-promotions-showreel"
              title="Radio Sponsorship & Promotions Showreel"
            >
              <p>
                Hear my work for Smooth Radio, including sponsor credits,
                programme trails and on-air promotions.
              </p>
            </Section>
          </RecoilRoot>
        </Showreel>
      </ContainerDefault>

      <Banner
        text="Shirlie is an outstanding voiceover, who always delivers a great read on anything"
        name="Duncan Brown"
        company="Group SPi Producer, Wireless"
      />

      <ContainerDefault>
        <Copy className="m-auto py-12 lg:w-8/12 lg:text-lg">
          <SectionTitle text="A read that fits the station" classes="pb-6" />
          <p>
            Station imaging gives a station its recognisable sound. Commercial
            advertising carries an advertiser’s message. Sponsorship and
            promotions sit within the station’s output, where the sponsor,
            presenter, programme or campaign needs to sound at home on air. For
            station identities and other examples, listen to my{" "}
            <Link to="/radio-imaging">radio imaging showreel</Link>.
          </p>
          <SectionTitle text="Studio and live direction" classes="pt-8 pb-6" />
          <p>
            I record from my broadcast-quality studio in Kent, using a
            Sennheiser MKH 416 in an acoustically treated room. You can direct
            me live via Source-Connect, Cleanfeed or Zoom. I can deliver WAV,
            MP3 or AIFF files. See my <Link to="/studio">studio setup</Link>.
          </p>
          <SectionTitle
            text="Request a quote or custom audition"
            classes="pt-8 pb-6"
          />
          <p>
            Send me the station or network, scripts or number of versions,
            intended usage and deadline. If you’d like to hear how I’d approach
            a particular trail or credit before booking, ask me about a short
            custom audition.
          </p>
          <ContactActions
            compact
            quotationSubject={quotationSubject}
            auditionSubject={auditionSubject}
          />
          <p className="text-center">
            Hear more in my{" "}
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
