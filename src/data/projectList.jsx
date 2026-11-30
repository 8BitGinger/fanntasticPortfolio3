import {
  FaGlobe,
  FaDiceD20,
  FaBrain,
  FaLayerGroup,
  FaTools,
  FaMusic,
} from 'react-icons/fa';

import { SiObsstudio } from 'react-icons/si';
import { HiMiniCircleStack } from 'react-icons/hi2';
import { MdOutlineDisabledByDefault } from 'react-icons/md';

import img1 from '../assets/pictures/project-pics/gumshoeProject.webp';
import img2 from '../assets/pictures/project-pics/anonymouseLogo.webp';
import img3 from '../assets/pictures/project-pics/socialUpProject.webp';
import img4 from '../assets/pictures/project-pics/aiGenProject.webp';
import img5 from '../assets/pictures/project-pics/cindervoidProject.webp';
import img6 from '../assets/pictures/project-pics/workforceManagerProject.webp';
import img8 from '../assets/pictures/project-pics/lyricMusicVideoMakerProject.webp';
import img9 from '../assets/pictures/project-pics/weeklyMoodalProject.webp';
import img13 from '../assets/pictures/project-pics/casinoSlotProject.webp';
import img14 from '../assets/pictures/project-pics/fxWizardProject.webp';
import img18 from '../assets/pictures/project-pics/golfGame.webp';
import img15 from '../assets/pictures/project-pics/geminiProject.webp';
import img7 from '../assets/pictures/project-pics/obsShowTimerProject.webp';
import img19 from '../assets/pictures/project-pics/ryfiProject.webp';
import img20 from '../assets/pictures/project-pics/webPhotoLogo.webp';
import img21 from '../assets/pictures/project-pics/silverKnight.webp';
import img22 from '../assets/pictures/project-pics/desktopOrganizer.webp';
import img23 from '../assets/pictures/project-pics/terraCotta.webp';
import img24 from '../assets/pictures/project-pics/8bitgotchi.webp';
import img25 from '../assets/pictures/project-pics/backdropStudio.png';
import img26 from '../assets/pictures/project-pics/scifiChess.webp';
import img27 from '../assets/pictures/project-pics/neonStudioProject.webp';
import img28 from '../assets/pictures/project-pics/oracleDeck.webp';
import img29 from '../assets/pictures/project-pics/rigCheck.webp';
import img30 from '../assets/pictures/project-pics/ryfiStudioLogo.webp';
import img31 from '../assets/pictures/project-pics/satTracker.webp';
import img32 from '../assets/pictures/project-pics/slideForge.webp';
import img33 from '../assets/pictures/project-pics/heliosFrontier.webp';
import img34 from '../assets/pictures/project-pics/lofiMixStudio.webp';
import img35 from '../assets/pictures/project-pics/realmWeave.webp';


const projectList = [
  {
    img: img14,
    title: 'FX Wizard',
    subtitle: 'OBS, Websockets, Python',
    description:
      'A custom OBS plugin suite built with Python and WebSockets for dynamic scene control, visual effects, and real-time stream automation.',
    link: '',
    git: 'https://github.com/8BitGinger/FXWizard_v2',
    youtube: '',
    category: 'obs',
  },

  {
    img: img19,
    title: 'RyFi Records',
    subtitle: 'React, Firebase',
    description:
      'A full-stack music label site for RyFi Records, built with React and Firebase to showcase artists, releases, and streaming links.',
    link: 'https://www.ryfimusic.com/',
    git: 'https://github.com/8BitGinger/ryfiMusic',
    youtube: '',
    category: 'fullstack',
    extraCategories: ['music'],
  },
  {
    img: img3,
    title: 'SocialUp↑',
    subtitle: 'Typescript, Gemini API',
    description:
      'An AI-powered social media assistant built with TypeScript and the Gemini API to help generate and refine social content.',
    link: 'https://social-up.vercel.app/',
    git: 'https://github.com/8BitGinger/socialUp',
    youtube: '',
    category: 'ai',
  },

  {
    img: img5,
    title: 'Cindervoid RPG',
    subtitle: 'Framer, React, Suno',
    description:
      'A dark fantasy TTRPG companion site built with React and Framer Motion, featuring a soundtrack created with Suno.',
    link: 'https://www.cindervoid.fun',
    git: 'https://github.com/8BitGinger/cindervoidrpg',
    youtube: '',
    category: 'game',
  },

  {
    img: img7,
    title: 'OBS Show Timer',
    subtitle: 'OBS, Websockets',
    description:
      'A lightweight OBS dock and talent display tool that displays a live, WebSocket-driven countdown timer for broadcasts and streams.',
    link: '',
    git: 'https://github.com/8BitGinger/obsDisplayTimer',
    youtube: '',
    category: 'obs',
  },

  {
    img: img4,
    title: 'AI Image Generator',
    subtitle: 'OpenAI API',
    description:
      'A web app that generates custom images from text prompts using the OpenAI API.',
    link: 'https://aigen-dth3.onrender.com/',
    git: 'https://github.com/8BitGinger/aiGen',
    youtube: '',
    category: 'ai',
  },

  {
    img: img2,
    title: 'Anonymouse',
    subtitle: 'MERNg Stack',
    description:
      'A full-stack social media platform built on the MERN stack with GraphQL, exploring a completely anonymous social media experience.',
    link: 'https://antisocialeyes.onrender.com/',
    git: 'https://github.com/8BitGinger/socialEyes',
    youtube: '',
    category: 'fullstack',
  },

  {
    img: img8,
    title: 'Lyric Music Video Maker',
    subtitle: 'Python',
    description:
      'A web app that allows users to create lyric music videos by syncing lyrics with audio tracks.',
    link: '',
    git: 'https://github.com/8BitGinger/lyricMaker',
    youtube: '',
    category: 'music',
  },

    {
    img: img35,
    title: 'Realm Weave',
    subtitle: 'JS, Canvas',
    description: 'A browser-based world-building tool for creating and visualizing fantasy realms.',
    link: 'https://8bitginger.github.io/realmWeave/',
    git: 'https://github.com/8BitGinger/realmWeave',
    youtube: '',
    category: 'web',
  },

  {
    img: img9,
    title: 'Weekly Moodal',
    subtitle: 'TypeScript, Svelte',
    description:
      'A weekly mood-tracking web app that pulls dynamic date-based data to help users log and reflect on how they feel.  This was a shared school project',
    link: 'https://8bitginger.github.io/newWeeklyMoodal/',
    git: 'https://github.com/8BitGinger/newWeeklyMoodal',
    youtube: '',
    category: 'web',
  },

  {
    img: img6,
    title: 'Workforce Manager',
    subtitle: 'BackEnd CRM, Inquirer',
    description:
      'A command-line CRM tool built with Node.js and Inquirer for managing employee roles, departments, and budgets from the terminal.',
    link: 'https://8bitginger.github.io/workforceManager/',
    git: 'https://github.com/8BitGinger/workforceManager',
    youtube: '',
    category: 'backend',
  },

    {
    img: img1,
    title: 'Gumshoe RPG',
    subtitle: 'React, Spline',
    description:
      'A noir detective-themed TTRPG companion site built with React and interactive 3D Spline scene to bring the world of Gumshoe to life.',
    link: 'https://gumshoerpg.com/',
    git: 'https://github.com/8BitGinger/GumshoeReact',
    youtube: '',
    category: 'game',
  },

  {
    img: img13,
    title: 'Casino Slots',
    subtitle: 'JS, Sass',
    description:
      'A browser-based slot machine game built with vanilla JavaScript and Sass, featuring animated reels and payout logic.',
    link: 'https://8bitginger.github.io/casinoSlot/',
    git: 'https://github.com/8BitGinger/casinoSlot',
    youtube: '',
    category: 'game',
  },

  {
    img: img15,
    title: "8Bit's Gemini",
    subtitle: 'Gemini API',
    description:
      "A conversational AI chat interface built around Google's Gemini API and designed to be a clone to gemini.",
    link: 'https://gemini-ryan.netlify.app/',
    git: 'https://github.com/8BitGinger/ryansGemini',
    youtube: '',
    category: 'ai',
  },



  {
    img: img18,
    title: 'Golf Simulator',
    subtitle: 'JavaScript, Canvas',
    description:
      'A browser-based mini golf game built with JavaScript and HTML5 Canvas, featuring interactive gameplay and physics-based mechanics.',
    link: 'https://8bitginger.github.io/golfSimulator/',
    git: 'https://github.com/8BitGinger/golfSimulator',
    youtube: '',
    category: 'game',
  },

    {
    img: img25,
    title: 'Backdrop Studio',
    subtitle: 'Canvas 2D, Remotion Player, Remotion CLI',
    description: 'Seeded, procedural motion backgrounds (29 patterns + a Chaos layer-stacker) drawn with Canvas 2D, previewed with the Remotion Player and rendered to video with the Remotion CLI. Every frame is a pure function of (look, time), so the same JSON renders the same pixels at any resolution, in any order, on any number of cores.',
    link: '',
    git: 'https://github.com/8BitGinger/motionDesignEngine',
    youtube: '',
    category: 'tools',
  },

  {
    img: img20,
    title: 'Web Media Optimizer',
    subtitle: 'Python tkinter',
    description:
      'A desktop app for optimizing and managing media files, built with Python and tkinter.',
    link: '',
    git: 'https://github.com/8BitGinger/webPhotoOptimizer',
    youtube: '',
    category: 'tools',
  },

  {
    img: img21,
    title: 'Silver Order',
    subtitle: 'JavaScript',
    description:
      'A browser based action RPG set in the world of the Nine Vales.  Plagued by Werewolves it challenges players to survive and uncover the mysteries of the land.',
    link: 'https://8bitginger.github.io/silverKnight/',
    git: 'https://github.com/8BitGinger/silverKnight',
    youtube: '',
    category: 'game',
  },



  {
    img: img23,
    title: 'TerraCotta Bot',
    subtitle: 'Javascript, OpenAI',
    description:
      'An automated, multi-stage media pipeline that transforms real-world daily news headlines into satire and renders them into ready-to-post 9:16 vertical videos.',
    link: '',
    git: 'https://github.com/8BitGinger/terracotta-bot',
    youtube: 'https://www.youtube.com/@TalesfromTerraCotta',
    category: 'tools',
  },

    {
    img: img24,
    title: '8BitGotchi',
    subtitle: 'Javascript',
    description:
      'A pocket pixel pet you raise in your browser. Pick a T-Rex, a ducky, or a toucan, then keep it fed, clean, and happy. Time keeps passing while the page is closed.',
    link: 'https://8bitginger.github.io/8BitGotchi/',
    git: 'https://github.com/8BitGinger/8BitGotchi',
    youtube: '',
    category: 'web',
  },


  
  {
    img: img26,
    title: '3D Sci-Fi Chess',
    subtitle: 'JavaScript',
    description: 'Sci-fi 3D chess in the browser. Command the cyan Aegis Fleet against the crimson Void Armada, a computer opponent, on a holographic board floating in deep space. Every capture plays as a short cinematic attack scene.',
    link: 'https://8bitginger.github.io/scifiChess/',
    git: 'https://github.com/8BitGinger/scifiChess',
    youtube: '',
    category: 'game',
  },

  {
    img: img27,
    title: 'Neon Studio - Web Audio Synthesizer',
    subtitle: 'Media Recorder, Web Audio API',
    description: 'NEON STUDIO MK-IV is a zero-dependency, browser-based retro-analog synthesizer and multi-instrument workstation designed to run natively on GitHub Pages or offline directly from index.html.  Built exclusively with the Web Audio API, HTML5 Canvas, and MediaRecorder.',
    link: 'https://8bitginger.github.io/neonStudio/',
    git: 'https://github.com/8BitGinger/neonStudio',
    youtube: '',
    category: 'music',
  },

  {
    img: img28,
    title: 'Oracle Deck',
    subtitle: 'JavaScript',
    description: 'OBS dock and overlay for an oracle deck.  Create fullscreen readings for your stream.',
    link: '',
    git: 'https://github.com/8BitGinger/manifestationOracle',
    youtube: '',
    category: 'obs',
  },

  {
    img: img29,
    title: 'Rig Check',
    subtitle: 'JavaScript',
    description: 'RigCheck is a lightweight, read-only local Node.js web dashboard for verifying podcast and broadcast studio readiness before going live or recording. It monitors several system metrics with minimal CPU overhead.',
    link: '',
    git: 'https://github.com/8BitGinger/rigcheck',
    youtube: '',
    category: 'obs',
    // Also listed under these filters.
    // extraCategories: ['tools'],
  },

  {
    img: img30,
    title: 'RyFi Studio - DAW',
    subtitle: 'Canvas, Audio API, JS',
    description: 'A browser DAW: React + Vite, vanilla CSS, the Web Audio API, and canvas waveforms.',
    link: '',
    git: 'https://github.com/8BitGinger/ryfiStudio',
    youtube: '',
    category: 'music',
  },

  {
    img: img31,
    title: 'Starlink Satellite Tracker',
    subtitle: 'JS, API',
    description: 'A visual tracker for Starlink satellites.',
    link: 'https://8bitginger.github.io/starlinkSatTracker/',
    git: 'https://github.com/8BitGinger/starlinkSatTracker',
    youtube: '',
    category: 'web',
  },

  {
    img: img32,
    title: 'Slide Forge',
    subtitle: 'Electron, JS, Python',
    description: 'A presentation tool built with Electron, JavaScript, and Python.',
    link: '',
    git: 'https://github.com/8BitGinger/videoSlideshowMaker',
    youtube: '',
    category: 'tools',
  },

    {
    img: img22,
    title: 'Desktop Organizer',
    subtitle: 'Python',
    description:
      'A desktop app for cleaning, transferring and organizing files on your computer, built with Python.',
    link: '',
    git: 'https://github.com/8BitGinger/desktopCleaner',
    youtube: '',
    category: 'tools',
  },

  {
    img: img33,
    title: 'Helios Frontier',
    subtitle: 'A Sci-Fi Strategy Game',
    description: 'A browser-based, turn-based 4X / resource-trading strategy game for 2–4 factions. Chart a procedurally generated star sector, trade resources, research technology and fight for control.',
    link: 'https://stategygame.vercel.app/',
    git: 'https://github.com/8BitGinger/strategyGame',
    youtube: '',
    category: 'game',
  },

  {
    img: img34,
    title: 'Lofi Mix Studio',
    subtitle: 'Python',
    description: 'A Python tool for creating lofi multi song mixes for YouTube.',
    link: '',
    git: 'https://github.com/8BitGinger/lofiMusicVidMaker',
    youtube: '',
    category: 'music',
  }, 


];

const getCategoryIcon = (category) => {
  switch (category?.toLowerCase()) {
    case 'web':
      return <FaGlobe />;
    case 'obs':
      return <SiObsstudio />;
    case 'tools':
      return <FaTools />;
    case 'game':
      return <FaDiceD20 />;
    case 'ai':
      return <FaBrain />;
    case 'backend':
      return <HiMiniCircleStack />;
    case 'fullstack':
      return <FaLayerGroup />;
    case 'music':
      return <FaMusic />;
    default:
      return <MdOutlineDisabledByDefault />;
  }
};

const iconList = {
  web: <FaGlobe />,
  obs: <SiObsstudio />,
  tools: <FaTools />,
  game: <FaDiceD20 />,
  ai: <FaBrain />,
  backend: <HiMiniCircleStack />,
  fullstack: <FaLayerGroup />,
  music: <FaMusic />,
  default: <MdOutlineDisabledByDefault />,
};

const categoryColors = {
  web: '#4CAF50',
  obs: '#2196F3',
  tools: '#FF9800',
  game: '#9C27B0',
  ai: '#E91E63',
  backend: '#607D8B',
  fullstack: '#795548',
  music: '#00BCD4',
  default: '#607D8B',
};

const categoryLabels = {
  web: 'Web',
  obs: 'OBS/vMix',
  tools: 'Tools',
  game: 'Games',
  ai: 'AI',
  backend: 'Backend',
  fullstack: 'Full-Stack',
  music: 'Music',
  default: 'Other',
};

// Display order for the category filter buttons on the Projects page
const categoryOrder = ['obs', 'fullstack', 'ai', 'tools', 'game', 'music', 'web', 'backend'];

export { getCategoryIcon, categoryColors, categoryLabels, categoryOrder, iconList };
export default projectList;
