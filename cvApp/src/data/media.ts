import type { Media } from './types';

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

// Keyed by the entry "id" in the locale files; entries without media are left out.
export const media: Record<string, Media> = {
  uds: { logo: img.uds },
  montmorency: { logo: img.montmorency },
  udemyAws: { logo: img.udemy, certificate: img.udemyCertificate },
  cgi: { logo: img.cgi },
  djob: { logo: img.djob },
  novaBus: { logo: img.novaBus },
  woltersKluwer: { logo: img.woltersKluwer },
  aquawave: { logo: img.aquawave },
  weatherSite: { picture: img.meteo },
  videoGame: { video: video.videoGame },
  plantRobot: { video: video.robot },
};
