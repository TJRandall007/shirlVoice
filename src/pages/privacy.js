import React from "react";
import styled from "styled-components";

import Layout from "../components/layout/layout";
import SEO from "../components/seo";
import Lead from "../components/lead/lead";
import { ContainerDefault } from "../components/container/container";
import { type } from "../theme";

const Privacy = ({ location }) => (
  <Layout location={location}>
    <SEO
      title="Privacy Notice"
      pathname="/privacy"
      description="How Shirlie Randall handles personal information when you visit her website, make an enquiry or book voice-over work."
    />
    <Lead title="Privacy Notice" />
    <ContainerDefault>
      <Notice className="mx-auto py-10 lg:py-16">
        <h2>Who is responsible</h2>
        <p>
          I’m Shirlie Randall, a UK sole trader and the data controller for my
          voice-over business and this website. I handle privacy enquiries
          myself. You can reach me at{" "}
          <a href="mailto:hello@shirlierandall.com?subject=Privacy%20enquiry">
            hello@shirlierandall.com
          </a>
          .
        </p>

        <h2>Enquiries, bookings and recordings</h2>
        <p>
          When you contact me, you may share your name, contact details,
          organisation, brief and scripts. A client or producer may give me your
          work contact details to arrange a project. I use this information to
          reply, prepare quotes or auditions, book and run sessions, deliver
          recordings and invoice for the work. I need enough information about
          your project to quote and billing details to invoice you.
        </p>
        <ul>
          <li>
            <strong>Contract.</strong> If you book as an individual, I use the
            information needed to provide the service or take steps you ask for
            before booking, such as preparing a quote.
          </li>
          <li>
            <strong>Legitimate interests.</strong> I use business contact
            details to respond to enquiries and manage work with clients and
            their teams. Keeping the website working and secure is also a
            legitimate interest.
          </li>
          <li>
            <strong>Legal obligation.</strong> I keep invoice and accounting
            records where required by tax or accounting law.
          </li>
        </ul>

        <h2>Hosting, email and other services</h2>
        <ul>
          <li>
            <strong>Website.</strong> Vercel hosts the site and handles
            technical information such as IP addresses to serve pages and keep
            the site secure. Your browser remembers scroll positions in the
            current tab so you can return to where you were.
          </li>
          <li>
            <strong>Email.</strong> My domain is set up to receive email through
            Fasthosts. Messages sent to my business address are forwarded to
            Gmail.
          </li>
          <li>
            <strong>Recordings.</strong> I keep original recordings locally on
            my Mac and use WeTransfer to deliver files to clients.
          </li>
          <li>
            <strong>Invoicing.</strong> I use Wave Accounting to prepare client
            invoices, which may include your name, billing details and a
            description of the work.
          </li>
          <li>
            <strong>Remote sessions.</strong> The service we agree to use, such
            as Source-Connect, Cleanfeed or Zoom, handles the connection and
            live audio.
          </li>
        </ul>

        <h2 id="analytics">Analytics cookies</h2>
        <p>
          With your consent, I use Google Analytics to understand how people
          find and use the site. Google receives page names, referring sites,
          basic device and visit information, and events such as showreel or
          video plays, downloads and clicks on enquiry links. The site sends the
          type of click and relevant service or sample name, without the email
          address, telephone number or contents of an enquiry. I use this
          information to improve the site. Advertising personalisation is turned
          off.
        </p>
        <p>
          Google Analytics uses first-party cookies (<code>_ga</code> and a
          site-specific <code>_ga_…</code>) to distinguish browsers and visits.
          They can last up to 90 days. This site stores your cookie choice in
          your browser for up to six months. Use Cookie Settings in the footer
          to change or withdraw consent at any time. If you withdraw consent,
          the site removes its analytics cookies and stops collecting analytics
          data.{" "}
          <a href="https://policies.google.com/privacy?hl=en-GB">
            Read Google’s privacy policy
          </a>
          .
        </p>

        <h2>YouTube videos</h2>
        <p>
          The video previews are served by this site. YouTube’s privacy-enhanced
          player loads only when you choose a video’s “Allow YouTube and play”
          button. When it loads, Google can receive information such as your IP
          address and may use cookies or similar technologies. You can remove
          the player by choosing “Unload YouTube player”. Google’s privacy
          policy explains how it handles information in the player and on
          YouTube itself.{" "}
          <a href="https://policies.google.com/privacy?hl=en-GB">
            Read Google’s privacy policy
          </a>
          .
        </p>

        <h2>How long information is kept</h2>
        <p>
          How long I keep enquiries and project information depends on whether
          the work goes ahead and whether I still need the information for
          delivery, revisions or business records. I periodically delete older
          recordings and correspondence when I no longer need them. I keep
          financial and tax records as required by HMRC.
        </p>

        <h2>Information handled outside the UK</h2>
        <p>
          Google and Vercel may handle information outside the UK. Both
          participate in the UK–US data bridge for eligible transfers to the US.{" "}
          <a href="https://policies.google.com/privacy/frameworks?hl=en-GB">
            Google explains its international transfers
          </a>
          . My <a href="https://vercel.com/legal/dpa">Vercel hosting terms</a>{" "}
          include standard data protection clauses and a UK addendum where
          needed.
        </p>
        <p>
          <a href="https://gb.wetransfer.com/explore/legal/privacy">
            WeTransfer
          </a>{" "}
          is based in the Netherlands, which the UK recognises as providing
          adequate protection. Its privacy policy explains how it protects
          transfers outside the European Economic Area.
        </p>
        <p>
          <a href="https://www.waveapps.com/legal/privacy-policy">Wave</a> may
          handle invoice information in Canada and the US, and its staff may
          access it from other countries. I have yet to verify which safeguards
          apply to these transfers for my invoicing account. You can email me
          for more information about overseas transfers or for a copy of any
          safeguards that apply.
        </p>

        <h2>Your rights and how to complain</h2>
        <p>
          You can ask for a copy of your information or ask me to correct it.
          Depending on how it’s used, you can also ask me to delete it, limit
          its use or provide it in a format you can take elsewhere.
        </p>
        <p>
          <strong>You have the right to object</strong> to uses based on my
          legitimate interests. If I rely on your consent, you can withdraw it
          at any time.
        </p>
        <p>
          To exercise a right or raise a concern, email me at{" "}
          <a href="mailto:hello@shirlierandall.com?subject=Privacy%20enquiry">
            hello@shirlierandall.com
          </a>
          . You also have the right to complain to the Information
          Commissioner’s Office (ICO).{" "}
          <a href="https://ico.org.uk/make-a-complaint/data-protection-complaints/">
            Make a data protection complaint to the ICO
          </a>{" "}
          or call <a href="tel:+443031231113">0303 123 1113</a>.
        </p>
      </Notice>
    </ContainerDefault>
  </Layout>
);

export default Privacy;

const Notice = styled.article`
  max-width: 42rem;
  color: ${type.default};
  line-height: 1.65;
  overflow-wrap: anywhere;

  h2 {
    margin-top: 1.5rem;
    margin-bottom: 0.3rem;
    font-size: 1.2rem;
    font-weight: 600;
    line-height: 1.35;
  }

  p + p,
  ul {
    margin-top: 0.65rem;
  }

  ul {
    list-style: disc;
    padding-left: 1.35rem;
  }

  li + li {
    margin-top: 0.45rem;
  }

  a {
    text-decoration: underline;
    text-underline-offset: 0.15em;
  }
`;
