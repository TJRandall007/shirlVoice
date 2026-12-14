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

import NarrationAudio from "../audio/narration.mp3";
import CorporateImage from "../images/corporate.jpeg";

const samples = [
  {
    name: "Corporate narration showreel",
    src: NarrationAudio,
    encodingFormat: "audio/mpeg",
  },
];

const examples = [
  { id: "wd9O2YUmf4Q", title: "Weight Watchers" },
  { id: "bqpGmArQiL8", title: "Nextdoor App" },
  { id: "A0uVkz-jJN4", title: "My Morrisons" },
];

const quotationSubject = "Corporate narration and e-learning quotation enquiry";

export default function CorporateNarration({ location }) {
  return (
    <Layout location={location}>
      <SEO
        title="Corporate Narration & E-learning Voice-over"
        pathname="/corporate-narration"
        description="British female voice-over artist Shirlie Randall records warm, authoritative narration for corporate films, explainers, documentaries, training and e-learning."
        serviceName="Corporate narration and e-learning voice-over"
        media={samples}
      />
      <Lead title="Corporate Narration & E-learning Voice-over" />
      <ContainerDefault>
        <Copy className="m-auto pt-8 lg:w-8/12 lg:text-lg">
          <p>
            I’m Shirlie Randall, a British female voice-over artist with over 25
            years’ experience. I bring a warm, engaging delivery to corporate
            films and explainers, and a calm, authoritative tone when a
            documentary or training script calls for it.
          </p>
          <p>
            For e-learning and staff training, I give instructions room to
            breathe so learners can follow each step. For an explainer, I keep
            the read conversational and give the key points emphasis. Listen to
            my corporate narration showreel below to hear the range.
          </p>
          <ContactActions compact quotationSubject={quotationSubject} />
        </Copy>
        <Showreel>
          <RecoilRoot>
            <Section
              title="Corporate narration"
              left={true}
              img={CorporateImage}
              src={NarrationAudio}
              durationSeconds={74.807}
              downloadLabel="Download corporate narration showreel (MP3)"
            >
              <p>
                This reel ranges from friendly, conversational narration to a
                more assured read. If you hear a tone that suits your project,
                let me know and I can use it as a starting point.
              </p>
            </Section>
          </RecoilRoot>
        </Showreel>
      </ContainerDefault>

      <Banner
        text="A true professional voiceover - terrific fun and brilliant to work with"
        name="Ed Scott"
        company="Executive Producer, Universal Music UK"
      />

      <ContainerDefault>
        <section aria-labelledby="corporate-examples" className="pt-12 pb-8">
          <div id="corporate-examples">
            <SectionTitle
              text="Selected corporate and explainer work"
              classes="pb-6"
            />
          </div>
          <Copy className="m-auto lg:w-8/12 lg:text-lg">
            <p>
              Hear my voice on explainer videos for Weight Watchers and My
              Morrisons, and on the Nextdoor app video. You’ll find more of my
              work in the <Link to="/video-samples">video portfolio</Link>.
            </p>
            <YouTubePrivacyNotice />
          </Copy>
          <VideoPlaybackProvider>
            <div className="grid gap-8 pt-8 lg:grid-cols-3">
              {examples.map((example) => (
                <VideoGroup key={example.id} {...example} />
              ))}
            </div>
          </VideoPlaybackProvider>
        </section>

        <Copy className="m-auto py-12 lg:w-8/12 lg:text-lg">
          <SectionTitle text="Studio and live direction" classes="pb-6" />
          <p>
            I record in my broadcast-quality studio in Kent, using a Sennheiser
            MKH 416 in an acoustically treated room. You can direct me live via
            Source-Connect, Cleanfeed or Zoom, and I can deliver WAV, MP3 or
            AIFF files. See my <Link to="/studio">studio setup</Link>.
          </p>
          <SectionTitle
            text="Request a quote or custom audition"
            classes="pb-6"
          />
          <p>
            Send me your script or approximate word count, how the recording
            will be used and when you need it. For a course, it helps to know
            how many modules there are. If you’d like to hear how I’d read your
            material before booking, ask about a short custom audition.
          </p>
          <ContactActions compact quotationSubject={quotationSubject} />
          <p className="text-center">
            Hear more in my{" "}
            <Link to="/audio-samples">voice-over demo library</Link> or visit my{" "}
            <Link to="/commercial-voice-over">commercial voice-over page</Link>.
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
