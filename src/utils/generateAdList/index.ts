// This function would generate your list of ads
function generateAdList(suiteData: { filename: string; sizes: string[]; basePath: string }) {
  return suiteData.sizes.map(size => ({
    name: `${suiteData.filename}${size}`,
    path: `/ads/${suiteData.basePath}/${suiteData.filename}${size}/index.html`
  }));
}

export default generateAdList;
