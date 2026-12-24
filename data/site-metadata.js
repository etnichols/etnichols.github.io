/** @type {import("pliny/config").PlinyConfig } */
const siteMetadata = {
  title: 'etnichols blog',
  author: 'Evan Nichols',
  headerTitle: 'Evan Nichols',
  intro:
    'I’m a software engineer at Interact. Before that, I worked at Google on Assignments and Forms. I build side projects and write now and then.',
  language: 'en-us',
  theme: 'system', // system, dark or light
  // siteLogo: '/static/images/logo.png',
  email: 'e3t5n6@gmail.com',
  siteUrl: 'https://etnichols.com',
  github: 'https://github.com/etnichols',
  twitter: 'https://twitter.com/etnichols_',
  linkedin: 'https://www.linkedin.com/in/etnichols',
  locale: 'en-US',
  search: {
    provider: 'kbar', // kbar or algolia
    kbarConfig: {
      searchDocumentsPath: 'search.json', // path to load documents to search
    },
  },
}

module.exports = siteMetadata
