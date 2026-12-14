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

import IvrAudio from "../audio/shirlie-randall-ivr-on-hold-demo.mp3";
import IvrImage from "../images/ivr-on-hold-demo-artwork.jpg";

const samples = [
  {
    name: "IVR and on-hold showreel",
    src: IvrAudio,
    encodingFormat: "audio/mpeg",
  },
];

const quotationSubject = "IVR, telephone and on-hold quotation enquiry";

export default function IvrTelephoneOnHold({ location }) {
  return (
    <Layout location={location}>
      <SEO
        title="IVR, Telephone & On-hold Voice-over"
        pathname="/ivr-telephone-on-hold"
        description="Shirlie Randall records clear, friendly British voice-overs for IVR menus, telephone greetings, call-routing prompts, voicemail and on-hold messages."
        serviceName="IVR, telephone and on-hold voice-over"
        media={samples}
      />
      <Lead title="IVR, Telephone & On-hold Voice-over" />
      <ContainerDefault>
        <Copy className="m-auto pt-8 lg:w-8/12 lg:text-lg">
          <p>
            I’m Shirlie Randall, a British voice-over artist. I record clear,
            friendly and professional messages for telephone systems, from the
            first welcome to the prompts that help callers reach the right
            person.
          </p>
          <p>
            For interactive voice response (IVR) menus, I give each option room
            to be heard. For voicemail and on-hold messages, I keep the tone
            warm and the information easy to follow. Hear the difference in my
            showreel below.
          </p>
          <ContactActions compact quotationSubject={quotationSubject} />
        </Copy>

        <Showreel>
          <RecoilRoot>
            <Section
              title="IVR and on-hold"
              left={true}
              img={IvrImage}
              src={IvrAudio}
              durationSeconds={31.555918}
              downloadLabel="Download IVR and on-hold showreel (MP3)"
            >
              <p>
                Hear how I use a clear, conversational read for telephone
                prompts and on-hold messaging.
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
        <Copy className="m-auto py-12 lg:w-8/12 lg:text-lg">
          <SectionTitle
            text="One voice across your phone system"
            classes="pb-6"
          />
          <p>
            I can record your telephone greeting, automated menus and
            call-routing prompts, along with voicemail, out-of-hours
            announcements and on-hold messages. Using the same voice and tone
            throughout gives callers a consistent welcome, even when they move
            between departments or call outside opening hours.
          </p>
          <SectionTitle text="Studio and audio delivery" classes="pt-8 pb-6" />
          <p>
            I record in my broadcast-quality studio in Kent, using a Sennheiser
            MKH 416 in an acoustically treated room. You can direct me live over
            Source-Connect, Cleanfeed or Zoom. I can deliver WAV, MP3 or AIFF
            files. If your phone-system provider specifies a format or file
            naming convention, send it with your brief. See my{" "}
            <Link to="/studio">studio setup</Link>.
          </p>
          <SectionTitle
            text="Request a quote or custom audition"
            classes="pt-8 pb-6"
          />
          <p>
            For a quote, send me your script or prompt list, any pronunciation
            notes, the delivery requirements and your deadline. If you’d like to
            hear how your greeting would sound before booking, ask me about a
            short custom audition.
          </p>
          <ContactActions compact quotationSubject={quotationSubject} />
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
