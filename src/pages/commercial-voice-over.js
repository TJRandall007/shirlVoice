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
  VideoGroup,
  VideoPlaybackProvider,
  YouTubePrivacyNotice,
} from "./video-samples";

import CommercialAudio from "../audio/commercial.mp3";
import CommercialImage from "../images/commercial.jpeg";

const samples = [
  {
    name: "Commercial voice-over showreel",
    src: CommercialAudio,
    encodingFormat: "audio/mpeg",
  },
];

const adverts = [
  { id: "brjGZcMftqg", title: "Crosse and Blackwell" },
  { id: "gSGrPSTgAgk", title: "Selfie Mic" },
  { id: "YDMUKlOQfb8", title: "Abellio Greater Anglia" },
];

export default function CommercialVoiceOver({ location }) {
  return (
    <Layout location={location}>
      <SEO
        title="British Female Commercial Voice-over"
        pathname="/commercial-voice-over"
        description="Shirlie Randall is an experienced British female voice-over artist for TV, radio and online advertising. Hear her commercial reel and request a quote."
        serviceName="Commercial voice-over"
        media={samples}
      />
      <Lead title="Commercial Voice-over" />
      <ContainerDefault>
        <Copy className="m-auto pt-8 lg:w-8/12 lg:text-lg">
          <p>
            I’m Shirlie Randall, a British female voice-over artist with over 25
            years’ experience. I record commercials for TV, radio and online
            campaigns, shaping the read around your brand, audience and brief.
          </p>
          <p>
            I can bring a natural warmth to an everyday read, lift the energy
            for a bright retail spot, or give a campaign a smoother, more
            understated delivery. Hear the range in my commercial showreel
            below.
          </p>
          <ContactActions
            compact
            quotationSubject="Commercial voice-over quotation enquiry"
          />
        </Copy>
        <Showreel>
          <RecoilRoot>
            <Section
              title="Commercial voice-over"
              left={true}
              img={CommercialImage}
              src={CommercialAudio}
              durationSeconds={73.9674}
              downloadLabel="Download commercial showreel (MP3)"
            >
              <p>
                Listen for the change in pace and tone, from bright and upbeat
                to warm, conversational and polished. If a read feels right for
                your brief, let me know which one.
              </p>
            </Section>
          </RecoilRoot>
        </Showreel>
      </ContainerDefault>

      <Banner
        text="We love working with Shirlie as she’s an absolute pro - always goes the extra mile to make sure clients are happy and does the business every time."
        name="Chris Thorpe"
        company="On The Sly"
      />

      <ContainerDefault>
        <section aria-labelledby="commercial-examples" className="pt-12 pb-8">
          <div id="commercial-examples">
            <SectionTitle text="Selected TV commercials" classes="pb-6" />
          </div>
          <Copy className="m-auto lg:w-8/12 lg:text-lg">
            <p>
              I’ve voiced TV ads for Crosse and Blackwell, Selfie Mic and
              Abellio Greater Anglia. You can watch those spots below, or find
              more examples, including Sky Vegas and Equazen, in my{" "}
              <Link to="/video-samples">voice-over video portfolio</Link>.
            </p>
            <YouTubePrivacyNotice />
          </Copy>
          <VideoPlaybackProvider>
            <div className="grid gap-8 pt-8 lg:grid-cols-3">
              {adverts.map((advert) => (
                <VideoGroup key={advert.id} {...advert} />
              ))}
            </div>
          </VideoPlaybackProvider>
        </section>
        <Copy className="m-auto py-12 lg:w-8/12 lg:text-lg">
          <SectionTitle text="Studio and live direction" classes="pb-6" />
          <p>
            I record in my broadcast-quality studio in Kent, with a Sennheiser
            MKH 416 in an acoustically treated room. You can direct the session
            live via Source-Connect, Cleanfeed or Zoom, and I can deliver WAV,
            MP3 or AIFF files. See my <Link to="/studio">studio setup</Link>.
          </p>
          <ProducerQuote>
            <blockquote>
              “Always friendly, happy to help and a joy to work with”
            </blockquote>
            <figcaption>Jonathan Young, Producer, Capital FM</figcaption>
          </ProducerQuote>
          <SectionTitle
            text="Request a quote or custom audition"
            classes="pb-6"
          />
          <p>
            For a quote, send me your script or word count, where the ad will
            run, the territories, the campaign length and your deadline. If
            you’d like to hear how I’d approach your script before booking, ask
            about a short custom audition.
          </p>
          <ContactActions
            compact
            quotationSubject="Commercial voice-over quotation enquiry"
          />
          <p className="text-center">
            You can also hear my{" "}
            <Link to="/radio-imaging">radio imaging showreel</Link> or explore
            my <Link to="/audio-samples">other voice-over demos</Link>. If your
            campaign is for shoppers, hear my{" "}
            <Link to="/in-store-radio">in-store radio and retail showreel</Link>
            .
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

const ProducerQuote = styled.figure`
  margin: 2.5rem 0;
  text-align: center;

  blockquote {
    font-style: italic;
  }

  figcaption {
    margin-top: 0.5rem;
    font-weight: 500;
  }
`;
