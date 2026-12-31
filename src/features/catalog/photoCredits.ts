type PhotoCredit = {
  item: string
  photographer: string
  source: string
  license: string
  licenseUrl: string
}

const unsplash = { license: 'Unsplash License', licenseUrl: 'https://unsplash.com/license' }
const ccBy = { license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' }

// CC BY photos must keep their credit for as long as the shop uses them.
export const photoCredits: PhotoCredit[] = [
  { item: 'Orange bag', photographer: 'Delight Dzansi', source: 'https://unsplash.com/photos/RhElxpk8WNg', ...unsplash },
  { item: 'Red bag', photographer: 'Megan B', source: 'https://unsplash.com/photos/OrX1v47QKp8', ...unsplash },
  { item: 'Coasters', photographer: 'Céline Druguet', source: 'https://unsplash.com/photos/egf6NVZUiMA', ...unsplash },
  { item: 'Plain notebook', photographer: 'psd', source: 'https://www.flickr.com/photos/45581782@N00/2424093544', ...ccBy },
  { item: 'Printed notebook', photographer: 'jonas.lowgren', source: 'https://www.flickr.com/photos/22687263@N03/14182407541', ...ccBy },
]
