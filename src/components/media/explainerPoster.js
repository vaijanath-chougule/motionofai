const posterFolder = '/media/explainer';
const posterWidths = [480, 960, 1672];

export const explainerPoster = {
  src: posterFolder + '/cold-email-960.webp',
  srcSet: posterWidths.map((width) => posterFolder + '/cold-email-' + width + '.webp ' + width + 'w').join(', '),
  width: 1672,
  height: 941,
};
