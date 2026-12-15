/**
 * SEO component that queries for data with
 *  Gatsby's useStaticQuery React hook
 *
 * See: https://www.gatsbyjs.com/docs/use-static-query/
 */

import React from "react";
import PropTypes from "prop-types";
import { Helmet } from "react-helmet";
import { useStaticQuery, graphql } from "gatsby";

function SEO({
  description,
  lang,
  media,
  meta,
  noIndex,
  pathname,
  serviceName,
  title,
}) {
  const { site } = useStaticQuery(
    graphql`
      query {
        site {
          siteMetadata {
            title
            description
            author
            email
            telephone
            siteUrl
            socialImage
          }
        }
      }
    `
  );

  const metaDescription = description || site.siteMetadata.description;
  const defaultTitle = site.siteMetadata?.title;
  const { siteUrl, socialImage } = site.siteMetadata;
  const canonicalUrl = new URL(pathname.replace(/\/+$/, "") || "/", siteUrl)
    .href;
  const socialImageUrl = new URL(socialImage, siteUrl).href;
  const personId = `${siteUrl}/#shirlie-randall`;
  const serviceId = `${siteUrl}/#voice-over-service`;
  const websiteId = `${siteUrl}/#website`;
  const pageServiceId = serviceName ? `${canonicalUrl}#service` : serviceId;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: "Shirlie Randall",
        url: site.siteMetadata.siteUrl,
        image: socialImageUrl,
        jobTitle: "British Female Voice-over Artist",
        email: site.siteMetadata.email,
        telephone: site.siteMetadata.telephone,
        address: {
          "@type": "PostalAddress",
          addressRegion: "Kent",
          addressCountry: "GB",
        },
        sameAs: [
          "https://www.instagram.com/shirlierandall/",
          "https://www.facebook.com/shirlie.randall/",
          "https://www.linkedin.com/in/shirlie-randall-4b4a9565/",
          "https://www.youtube.com/channel/UCK-jWHW4pfzZSJXM6IbTQMw",
          "https://www.voiceovers.co.uk/shirlie.randall/",
          "https://www.humanvoiceovers.co.uk/talent-shirlie-randall",
        ],
        knowsAbout: [
          "Commercial voice-over",
          "Radio imaging",
          "Radio sponsorship and on-air promotions",
          "Corporate narration",
          "E-learning narration",
          "IVR and on-hold messaging",
          "Jingles and singing",
        ],
      },
      {
        "@type": "Service",
        "@id": serviceId,
        name: "Shirlie Randall Voice-over",
        url: site.siteMetadata.siteUrl,
        description: site.siteMetadata.description,
        serviceType: [
          "Commercial voice-over",
          "Radio imaging",
          "Radio sponsorship and on-air promotions",
          "Corporate narration",
          "E-learning narration",
          "IVR and on-hold voice-over",
        ],
        areaServed: ["United Kingdom", "Worldwide"],
        provider: { "@id": personId },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: defaultTitle,
        publisher: { "@id": personId },
        inLanguage: lang,
      },
      ...(serviceName
        ? [
            {
              "@type": "Service",
              "@id": pageServiceId,
              name: serviceName,
              serviceType: serviceName,
              url: canonicalUrl,
              description: metaDescription,
              areaServed: { "@type": "Country", name: "United Kingdom" },
              provider: { "@id": personId },
            },
          ]
        : []),
      {
        "@type":
          pathname === "/about"
            ? "AboutPage"
            : media.length && !serviceName
            ? "CollectionPage"
            : "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description: metaDescription,
        isPartOf: { "@id": websiteId },
        about: { "@id": pathname === "/about" ? personId : pageServiceId },
        ...(media.length && {
          hasPart: media.map(({ name, src, encodingFormat, duration }) => ({
            "@type": "AudioObject",
            name,
            contentUrl: new URL(src, siteUrl).href,
            encodingFormat,
            duration,
            creator: { "@id": personId },
          })),
        }),
      },
    ],
  };

  return (
    <Helmet
      htmlAttributes={{
        lang,
      }}
      title={title}
      titleTemplate={defaultTitle ? `%s | ${defaultTitle}` : null}
      link={[{ rel: `canonical`, href: canonicalUrl }]}
      meta={[
        {
          name: `description`,
          content: metaDescription,
        },
        {
          property: `og:title`,
          content: title,
        },
        {
          property: `og:description`,
          content: metaDescription,
        },
        {
          property: `og:type`,
          content: `website`,
        },
        {
          property: `og:url`,
          content: canonicalUrl,
        },
        {
          property: `og:image`,
          content: socialImageUrl,
        },
        {
          property: `og:image:alt`,
          content: `Shirlie Randall, British voice-over artist`,
        },
        {
          name: `twitter:card`,
          content: `summary`,
        },
        {
          name: `twitter:creator`,
          content: site.siteMetadata?.author || ``,
        },
        {
          name: `twitter:title`,
          content: title,
        },
        {
          name: `twitter:description`,
          content: metaDescription,
        },
        {
          name: `twitter:image`,
          content: socialImageUrl,
        },
        ...(noIndex ? [{ name: `robots`, content: `noindex, nofollow` }] : []),
      ].concat(meta)}
    >
      {!noIndex && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData).replace(/</g, "\\u003c")}
        </script>
      )}
    </Helmet>
  );
}

SEO.defaultProps = {
  lang: `en-GB`,
  media: [],
  meta: [],
  description: ``,
  noIndex: false,
  pathname: `/`,
};

SEO.propTypes = {
  description: PropTypes.string,
  lang: PropTypes.string,
  media: PropTypes.arrayOf(PropTypes.object),
  meta: PropTypes.arrayOf(PropTypes.object),
  noIndex: PropTypes.bool,
  pathname: PropTypes.string,
  serviceName: PropTypes.string,
  title: PropTypes.string.isRequired,
};

export default SEO;
