// This function would generate your list of ads
function generateAdList(suiteData: { filename: string; sizes: string[]; basePath: string, filenameAppend?: string }) {

  const processedSizes = [];

  suiteData.sizes.forEach(size => {
    const name = size;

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

    const ad = { name, path, width, height };
    processedSizes.push(ad);
  });
  
  return processedSizes;
}

export default generateAdList;
