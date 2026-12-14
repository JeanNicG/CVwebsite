import type { Media } from './types';

// Loaded with require() so Metro bundles them.
const img = {
  uds: require('../../assets/images/uds_logo.png'),
  montmorency: require('../../assets/images/CollegeMontmorencyLogo.png'),
  udemy: require('../../assets/images/udemyLogo.png'),
  udemyCertificate: require('../../assets/images/udemyCertificate.jpg'),
  cgi: require('../../assets/images/cgi_logo.png'),
  djob: require('../../assets/images/djob_logo.png'),
  novaBus: require('../../assets/images/NovaBuslogo.png'),
  woltersKluwer: require('../../assets/images/wolters_kluwer_logo.png'),
  aquawave: require('../../assets/images/aquawave_logo.png'),
  meteo: require('../../assets/images/meteoLog.png'),
};

const video = {
  videoGame: require('../../assets/images/videoGame.mp4'),
  robot: require('../../assets/images/robot.mp4'),
};

// Media per section, then per entry, in the same order as the entries in the locale files.
export const media: Media[][] = [
  [{ logo: img.uds }, { logo: img.montmorency }, { logo: img.udemy, certificate: img.udemyCertificate }],
  [],
  [{ logo: img.cgi }, { logo: img.djob }, { logo: img.novaBus }, { logo: img.woltersKluwer }],
  [{ logo: img.aquawave }, {}, { picture: img.meteo }, { video: video.videoGame }, { video: video.robot }],
  [{}, {}, {}],
  [],
];
