export const atlasCoordinates: Record<string, [number, number]> = {
  bali: [115.19, -8.41],
  santorini: [25.46, 36.39],
  maldives: [73.22, 3.2],
  switzerland: [8.23, 46.82],
  paris: [2.35, 48.86],
  london: [-0.13, 51.51],
  dubai: [55.27, 25.2],
  tokyo: [139.69, 35.69],
  singapore: [103.82, 1.35],
  rome: [12.5, 41.9],
  barcelona: [2.17, 41.39],
  istanbul: [28.98, 41.01],
  bangkok: [100.5, 13.76],
  "new-york": [-74.01, 40.71],
  sydney: [151.21, -33.87],
  "cape-town": [18.42, -33.92],
  phuket: [98.39, 7.88],
  venice: [12.32, 45.44],
  mauritius: [57.55, -20.35],
  amsterdam: [4.9, 52.37],
  kyoto: [135.77, 35.01],
  "kuala-lumpur": [101.69, 3.14],
  lisbon: [-9.14, 38.72],
  seychelles: [55.49, -4.68],
};

export function projectDestination(id: string) {
  const [longitude, latitude] = atlasCoordinates[id] || [0, 0];
  return {
    x: ((longitude + 180) / 360) * 1000,
    y: ((85 - latitude) / 145) * 500,
  };
}
