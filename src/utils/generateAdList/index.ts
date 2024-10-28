// This function would generate your list of ads
function generateAdList(suiteData: { filename: string; sizes: string[]; basePath: string, filenameAppend?: string }) {

  const sizeNames = {
    '300x250': 'medium_rectangle',
    '336x280': 'large_rectangle',
    '728x90': 'leaderboard',
    '300x50': 'mobile_banner',
    '320x50': 'mobile_leaderboard',
    '300x600': 'half_page',
    '970x250': 'billboard',
    '160x600': 'wide_skyscraper',
    '120x600': 'skyscraper'
  }

  const processedSizes = [];

  suiteData.sizes.forEach(size => {
    const name = size;

    //get sizename from sizeNames object
    const sizeName = sizeNames[size] || 'size_not-available';

    //process the path
    let fullFilename = '';
    if (suiteData.filename) fullFilename += `${suiteData.filename}`
    fullFilename += `${name}`
    if (suiteData.filenameAppend) fullFilename += `${suiteData.filenameAppend}`;

    let path = '/ads/';
    if (suiteData.basePath) path += `${suiteData.basePath}/`;
    path += `${fullFilename}/index.html`;
    
    //process appropriate width and height of ad if available
    const [widthStr, heightStr] = size.split('x');
    const width = !isNaN(Number(widthStr)) ? Number(widthStr) : null;
    const height = !isNaN(Number(heightStr)) ? Number(heightStr) : null;

    const ad = { name, sizeName, path, width, height };
    processedSizes.push(ad);
  });
  
  return processedSizes;
}

export default generateAdList;
