module.exports = {
  trailingSlash: `never`,
  siteMetadata: {
    title: `Shirlie Randall`,
    siteUrl: `https://shirlierandall.com`,
    description: `Award-quality British female voiceover artist with 20+ years' experience. Currently the voice of Global's Smooth Radio Network. Clients include Disney, NHS & Sky.`,
    author: `@shirlierandall`,
    email: `hello@shirlierandall.com`,
    telephone: `+447825248481`,
    socialImage: `/shirlie-randall.jpg`,
  },
  plugins: [
    `gatsby-plugin-gatsby-cloud`,
    `gatsby-plugin-react-helmet`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Shirlie Randall Voice-over Artist`,
        short_name: `Shirlie Randall`,
        start_url: `/`,
        background_color: `#F6F8FE`,
        theme_color: `#f7c0c4`,
        display: `minimal-ui`,
        icon: `src/images/logo/shirl-logo.png`, // This path is relative to the root of the site.
      },
    },
    {
      resolve: `gatsby-plugin-google-fonts`,
      options: {
        fonts: [`DM Serif Display\:400`, `Rubik\:400,500,600,900`],
        display: "swap",
      },
    },
    {
      resolve: `gatsby-plugin-styled-components`,
    },
    // this (optional) plugin enables Progressive Web App + Offline functionality
    // To learn more, visit: https://gatsby.dev/offline
    // `gatsby-plugin-offline`,
    `gatsby-plugin-postcss`,
  ],
};
