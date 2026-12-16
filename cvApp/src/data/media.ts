import type { Media } from './types';

const img = {
  uds: require('../../media/uds_logo.png'),
  montmorency: require('../../media/CollegeMontmorencyLogo.png'),
  udemy: require('../../media/udemyLogo.png'),
  udemyCertificate: require('../../media/udemyCertificate.jpg'),
  cgi: require('../../media/cgi_logo.png'),
  djob: require('../../media/djob_logo.png'),
  novaBus: require('../../media/NovaBuslogo.png'),
  woltersKluwer: require('../../media/wolters_kluwer_logo.png'),
  aquawave: require('../../media/aquawave_logo.png'),
  meteo: require('../../media/meteoLog.png'),
};

const poster = {
  videoGame: require('../../media/videoGamePoster.jpg'),
  robot: require('../../media/robotPoster.jpg'),
};

const video = {
  videoGame: require('../../media/videoGame.mp4'),
  robot: require('../../media/robot.mp4'),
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
  videoGame: { video: video.videoGame, videoPoster: poster.videoGame },
  plantRobot: { video: video.robot, videoPoster: poster.robot },
};
