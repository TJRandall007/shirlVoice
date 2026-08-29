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

function SEO({ description, lang, meta, noIndex, pathname, title }) {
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
  const canonicalUrl = `${site.siteMetadata.siteUrl}${pathname}`;
  const socialImageUrl = `${site.siteMetadata.siteUrl}${site.siteMetadata.socialImage}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.siteMetadata.siteUrl}/#shirlie-randall`,
        name: "Shirlie Randall",
        url: site.siteMetadata.siteUrl,
        image: socialImageUrl,
        jobTitle: "British Voice-over Artist",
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
        ],
        knowsAbout: [
          "Commercial voice-over",
          "Radio imaging",
          "Corporate narration",
          "E-learning narration",
          "IVR and on-hold messaging",
          "Jingles and singing",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${site.siteMetadata.siteUrl}/#voice-over-service`,
        name: "Shirlie Randall Voice-over",
        url: site.siteMetadata.siteUrl,
        image: socialImageUrl,
        description: site.siteMetadata.description,
        email: site.siteMetadata.email,
        telephone: site.siteMetadata.telephone,
        areaServed: ["United Kingdom", "Worldwide"],
        founder: { "@id": `${site.siteMetadata.siteUrl}/#shirlie-randall` },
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
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
}

SEO.defaultProps = {
  lang: `en`,
  meta: [],
  description: ``,
  noIndex: false,
  pathname: `/`,
};

SEO.propTypes = {
  description: PropTypes.string,
  lang: PropTypes.string,
  meta: PropTypes.arrayOf(PropTypes.object),
  noIndex: PropTypes.bool,
  pathname: PropTypes.string,
  title: PropTypes.string.isRequired,
};

export default SEO;
