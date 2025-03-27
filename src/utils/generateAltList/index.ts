// This function would generate your list of ads
export default function generateAltList(suiteData: {
  basePath: string;
  filename: string;
  sizes: string[];
}) {
  return suiteData.sizes.map(alt => ({
    name: alt,
    path: `/ads/${suiteData.basePath}/${alt}/index.html`,
    width: 300,
    height: 250,
    sizeName: 'medium_rectangle'
  }));
}
