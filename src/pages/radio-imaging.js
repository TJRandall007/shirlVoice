import React from "react";
import { Link } from "gatsby";
import { RecoilRoot } from "recoil";
import styled from "styled-components";

import Layout from "../components/layout/layout";
import SEO from "../components/seo";
import Lead from "../components/lead/lead";
import { ContainerDefault } from "../components/container/container";
import { SectionTitle } from "../components/type/heading";
import ContactActions from "../components/contact-actions/contact-actions";
import { Banner } from "../components/roadblock/banner";
import { Section } from "./audio-samples";

import ImagingAudio from "../audio/imaging.mp3";
import ImagingImage from "../images/imaging.jpeg";

const samples = [
  {
    name: "Radio imaging showreel",
    src: ImagingAudio,
    encodingFormat: "audio/mpeg",
  },
];

export default function RadioImaging({ location }) {
  return (
    <Layout location={location}>
      <SEO
        title="Radio Imaging Voice-over"
        pathname="/radio-imaging"
        description="British voice-over artist Shirlie Randall records station imaging, with wider radio credits across 25+ UK stations. Hear her imaging showreel and request a quote."
        serviceName="Radio imaging voice-over"
        media={samples}
      />
      <Lead title="Radio Imaging Voice-over" />
      <ContainerDefault>
        <Copy className="m-auto pt-8 lg:w-8/12 lg:text-lg">
          <p>
            I’m Shirlie Randall, a British voice-over artist. My radio work
            spans imaging, sponsorship and promotions for more than 25 UK
            stations, including work for Virgin Radio, KMFM, The Wireless Group
            and UKRD.
          </p>
          <p>
            With over 25 years’ voice-over experience, I bring pace, personality
            and a warm British delivery to station imaging and radio promos.
            Listen to my radio imaging showreel below, or get in touch to
            discuss the sound you want for your station.
          </p>
          <ContactActions
            compact
            quotationSubject="Radio imaging quotation enquiry"
          />
        </Copy>

        <Showreel>
          <RecoilRoot>
            <Section
              title="Radio imaging"
              left={true}
              img={ImagingImage}
              src={ImagingAudio}
              durationSeconds={133.682}
              downloadLabel="Download radio imaging showreel (MP3)"
            >
              <p>
                Hear Shirlie’s radio imaging showreel for a range of reads
                across station imaging, sponsorship and promotions.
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
          <SectionTitle text="Studio and directed sessions" classes="pb-6" />
          <p>
            Shirlie records from her broadcast-quality studio in Kent, using a
            Sennheiser MKH 416 in an acoustically treated room. Producers can
            direct live sessions via Source-Connect, Cleanfeed, Zoom, Microsoft
            Teams or Google Meet. Recordings can be delivered in WAV, MP3 or
            AIFF. See the <Link to="/studio">studio and recording details</Link>
            .
          </p>
          <ProducerQuote>
            <blockquote>
              “You're just the best at what you do - what more is there to say!”
            </blockquote>
            <figcaption>Danny Rhodes, KMFM Audio Producer</figcaption>
          </ProducerQuote>
          <SectionTitle
            text="Request a quote or custom audition"
            classes="pb-6"
          />
          <p>
            Share your station or project, a sample script, the intended usage
            and your timings. If you’re deciding on a sound, ask about a short
            custom audition using your script.
          </p>
          <ContactActions
            compact
            quotationSubject="Radio imaging quotation enquiry"
          />
          <p className="text-center">
            For programme trails and sponsor credits, hear my Smooth Radio reel
            on the{" "}
            <Link to="/radio-sponsorship-promotions">
              radio sponsorship and promotions page
            </Link>
            . You can also explore the{" "}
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
