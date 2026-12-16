import React, { useEffect, useState } from "react";
import { Link } from "gatsby";
import { RecoilRoot } from "recoil";
import styled from "styled-components";
import { Parallax } from "react-scroll-parallax";

import Layout from "../components/layout/layout";
import SEO from "../components/seo";
import { Banner } from "../components/roadblock/banner";
import { Contact } from "../components/roadblock/contact";
import { Action } from "../components/action/action";
import { ContainerDefault } from "../components/container/container";
import Lead from "../components/lead/lead";
import Player from "../components/player/player";
import { SectionMinorTitle } from "../components/type/heading";
import ContactActions from "../components/contact-actions/contact-actions";
import { showreelName, trackEvent } from "../analytics";
import {
  inStoreRadioShowreel,
  inStoreRadioAudioObject,
} from "../in-store-radio-showreel";
import {
  smoothRadioShowreel,
  smoothRadioAudioObject,
} from "../smooth-radio-showreel";

import { accent } from "../theme";

// Audio
import CommercialAudio from "../audio/commercial.mp3";
import ContinuityAudio from "../audio/continuity.mp3";
import ImagingAudio from "../audio/imaging.mp3";
import JingleAudio from "../audio/jingle.mp3";
import NarrationAudio from "../audio/narration.mp3";
import SingingAudio from "../audio/singing.mp3";
import IvrAudio from "../audio/shirlie-randall-ivr-on-hold-demo.mp3";

// Images
import CommercialImage from "../images/commercial.jpeg";
import ImagingImage from "../images/imaging.jpeg";
import CorporateImage from "../images/corporate.jpeg";
import ContinuityImage from "../images/continuity.jpeg";
import JinglesImage from "../images/jingles.jpeg";
import SingingImage from "../images/singing.jpeg";
import IvrImage from "../images/ivr-on-hold-demo-artwork.jpg";

const audioDemos = [
  ["Commercial voice-over", CommercialAudio],
  ["Radio imaging", ImagingAudio],
  ["Narration and corporate", NarrationAudio],
  ["TV and radio continuity", ContinuityAudio],
  ["IVR, telephone prompts and on-hold", IvrAudio],
  ["Jingles and vocals", JingleAudio],
  ["Singing", SingingAudio],
].map(([name, src]) => ({ name, src, encodingFormat: "audio/mpeg" }));

const SectionPlayer = ({
  title,
  img,
  src,
  resi,
  showreel,
  durationSeconds,
}) => {
  if (resi > 0) {
    return (
      <Parallax y={[40, -40]} styleOuter={{ flex: 1 }}>
        <SectionGridPlayer>
          <Player
            title={`${title}${showreel ? " showreel" : ""}`}
            src={src}
            image={img}
            durationSeconds={durationSeconds}
          />
        </SectionGridPlayer>
      </Parallax>
    );
  }

  return (
    <SectionGridPlayer>
      <Player
        title={`${title}${showreel ? " showreel" : ""}`}
        src={src}
        image={img}
        durationSeconds={durationSeconds}
      />
    </SectionGridPlayer>
  );
};

const SectionCopy = ({
  title,
  left,
  children,
  download,
  resi,
  downloadLabel,
}) => (
  <SectionGridCopy
    style={{ flex: resi === 1 ? 1 : 2 }}
    className="flex align-center"
  >
    <div>
      <SectionMinorTitle classes="pb-6 text-left leading-3" text={title} />
      <div className={left ? "lg:pr-32" : "lg:pr-12"}>{children}</div>
      <Action
        classes="demo-download mt-2 inline-block"
        value={
          downloadLabel ??
          `Download ${title} demo (${
            download.endsWith(".wav") ? "WAV" : "MP3"
          })`
        }
        to={download}
        download={true}
        onClick={() =>
          trackEvent("showreel_download", {
            showreel_name: showreelName(title),
          })
        }
      />
    </div>
  </SectionGridCopy>
);

export const Section = ({
  id,
  title,
  img,
  src,
  left,
  showreel = true,
  durationSeconds,
  downloadLabel,
  children,
}) => {
  const [resi, setResi] = useState(3);

  function handleResize() {
    const w = document.documentElement.clientWidth;

    const size = w > 768 ? 2 : w > 640 ? 1 : 0;

    setResi(size);
  }

  useEffect(() => {
    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section id={id ?? title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}>
      <SectionGrid className="lg:py-16 md:flex">
        {resi === 0 && (
          <>
            <SectionPlayer
              title={title}
              img={img}
              src={src}
              resi={resi}
              showreel={showreel}
              durationSeconds={durationSeconds}
            />
            <SectionCopy
              title={title}
              left={true}
              children={children}
              download={src}
              downloadLabel={downloadLabel}
              resi={resi}
            />
          </>
        )}
        {resi > 0 && left && (
          <>
            <SectionPlayer
              title={title}
              img={img}
              src={src}
              resi={resi}
              showreel={showreel}
              durationSeconds={durationSeconds}
            />
            {resi > 0 && (
              <SectionCopy
                title={title}
                left={left}
                children={children}
                download={src}
                downloadLabel={downloadLabel}
                resi={resi}
              />
            )}
          </>
        )}
        {resi > 0 && !left && (
          <>
            {resi > 0 && (
              <SectionCopy
                title={title}
                left={left}
                children={children}
                download={src}
                downloadLabel={downloadLabel}
                resi={resi}
              />
            )}
            <SectionPlayer
              title={title}
              img={img}
              src={src}
              resi={resi}
              showreel={showreel}
              durationSeconds={durationSeconds}
            />
          </>
        )}
      </SectionGrid>
    </section>
  );
};

const Intro = () => (
  <ShowreelsIntro className="m-auto lg:w-8/12 lg:text-lg">
    <p>
      Listen to Shirlie Randall’s professional British female voice-over demos,
      including commercials, in-store radio, station imaging, sponsorship and
      promotions, narration, continuity, jingles and singing.
    </p>
    <p>
      With over 25 years’ experience, Shirlie has voiced imaging, sponsorship
      and promotions for more than 25 UK radio stations. She is a regular voice
      for sponsorship and promotions on Global’s Smooth Radio Network.
    </p>
    <p>
      From bright, engaging commercials to warm narration and authoritative
      corporate delivery, every performance is recorded with creativity,
      professionalism and attention to detail. See the{" "}
      <a className="underline" href="/studio">
        broadcast studio and remote session options
      </a>
      .
    </p>
    <p>
      Need a particular style or a custom audition? Email Shirlie to discuss
      your project.
    </p>
    <ContactActions compact />
  </ShowreelsIntro>
);

const Showreels = ({ location }) => (
  <Layout location={location}>
    <RecoilRoot>
      <SEO
        title="British Female Voice-over Demos"
        pathname={location.pathname}
        media={[...audioDemos, smoothRadioAudioObject, inStoreRadioAudioObject]}
        description="Hear Shirlie Randall’s British female voice-over demos for commercials, in-store radio, station imaging, sponsorship and promotions, narration and continuity."
      />
      <Lead title="Shirlie Randall — British Voice-over Demos" />
      <ShowreelsContainer className="pt-8 lg:py-16">
        <ContainerDefault>
          <Intro />

          <Section
            title="Commercial voice-over"
            left={true}
            img={CommercialImage}
            src={CommercialAudio}
          >
            <p>
              Bright and upbeat, smooth and sophisticated, natural and warm, or
              cool and contemporary—Shirlie delivers versatile commercial
              voice-overs tailored to your brand, audience and campaign.
            </p>
            <p>
              <a className="underline" href="/commercial-voice-over">
                Explore Shirlie’s commercial voice-over services
              </a>
              .
            </p>
          </Section>
          <Section left={false} {...inStoreRadioShowreel}>
            <p>
              Hear Shirlie’s retail reads for supermarket promotions, special
              offers and customer announcements.{" "}
              <Link className="underline" to="/in-store-radio">
                Explore in-store radio and retail voice-over
              </Link>
              .
            </p>
          </Section>
          <Section
            title="Radio imaging"
            left={false}
            img={ImagingImage}
            src={ImagingAudio}
          >
            <p>
              Shirlie brings pace and personality to station imaging. Her wider
              radio credits include Virgin Radio, KMFM, The Wireless Group and
              UKRD.
            </p>
            <p>
              <a className="underline" href="/radio-imaging">
                Explore Shirlie’s radio imaging services
              </a>
              .
            </p>
          </Section>
          <Section left={true} {...smoothRadioShowreel}>
            <p>
              Hear Shirlie’s sponsorship credits, programme trails and on-air
              promotions for Global’s Smooth Radio Network.
            </p>
            <p>
              <Link className="underline" to="/radio-sponsorship-promotions">
                Explore radio sponsorship and promotions
              </Link>
              .
            </p>
          </Section>
          <Section
            title="Narration and corporate"
            left={true}
            img={CorporateImage}
            src={NarrationAudio}
          >
            <p>
              Warm and friendly or sincere and authoritative, Shirlie records
              clear, engaging narration for corporate films, documentaries,
              e-learning and audiobooks.
            </p>
            <p>
              <Link className="underline" to="/corporate-narration">
                Explore corporate narration and e-learning voice-over
              </Link>
              .
            </p>
          </Section>
          <Section
            title="TV and radio continuity"
            left={false}
            img={ContinuityImage}
            src={ContinuityAudio}
          >
            <p>
              A natural, warm delivery combined with improvisation and
              scriptwriting experience gives Shirlie’s continuity work an easy,
              seamless flow between programmes.
            </p>
          </Section>
          <Section
            title="IVR, telephone prompts and on-hold"
            left={true}
            img={IvrImage}
            src={IvrAudio}
          >
            <p>
              Clear, friendly and consistent voice prompts help customers move
              confidently through telephone menus and on-hold information.
              Shirlie records professional IVR, call-routing prompts, voicemail
              greetings and on-hold messages tailored to your organisation.
            </p>
            <p>
              <Link className="underline" to="/ivr-telephone-on-hold">
                Explore IVR, telephone and on-hold voice-over
              </Link>
              .
            </p>
          </Section>
          <Section
            title="Jingles and vocals"
            left={false}
            img={JinglesImage}
            src={JingleAudio}
          >
            <p>
              Professionally trained and highly versatile, Shirlie records
              memorable vocals for jingles and music beds, from bright and
              bubbly to cool and commercial.
            </p>
          </Section>
          <Section
            title="Singing"
            left={true}
            img={SingingImage}
            src={SingingAudio}
          >
            <p>
              Classically trained from the age of nine, Shirlie featured on
              Darren Tate’s charted trance track “Let the Light Shine In” and
              brings extensive stage and studio experience to every singing
              project.
            </p>
          </Section>
        </ContainerDefault>
        <Banner
          text="You're just the best at what you do - what more is there to say!"
          name="Danny Rhodes"
          company="KMFM Audio Producer"
        />
        <Contact />
      </ShowreelsContainer>
    </RecoilRoot>
  </Layout>
);

export default Showreels;

const ShowreelsContainer = styled.div`
  background: white;
`;

const ShowreelsIntro = styled.div`
  &:after {
    content: "";
    width: 42px;
    height: 4px;
    background: ${accent};
    position: absolute;
    left: 50%;
    margin-left: -21px;
  }

  p {
    padding-bottom: 1em;
  }
`;

const SectionGrid = styled.div``;

const SectionGridCopy = styled.div`
  align-items: center;
  justify-content: center;
  height: 400px;
  padding: 32px;

  p {
    padding-bottom: 1em;
  }

  @media (max-width: 640px) {
    display: block;
    height: auto;
    padding: 12px 32px 64px;

    .demo-download {
      align-items: center;
      background: ${accent};
      border-color: ${accent};
      display: flex;
      font-weight: 500;
      justify-content: center;
      min-height: 76px;
      text-align: center;
      width: 100%;
    }
  }
`;

const SectionGridPlayer = styled(SectionGridCopy)`
  flex: 1;

  @media (max-width: 640px) {
    padding: 32px 32px 12px;
  }
`;
