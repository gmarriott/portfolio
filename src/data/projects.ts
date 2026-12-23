import type { ImageMetadata } from 'astro';
import movieSearch from '../assets/projects/movie-search-app.png';
import tutorful from '../assets/projects/tutorful-landing-page.png';
import spacex from '../assets/projects/spacex-viewer.png';
import truckRun from '../assets/projects/truck-run.png';
import vr from '../assets/projects/dev-demand-vr.png';

export interface Project {
  title: string;
  description: string;
  tags: string[];
  image: ImageMetadata;
  demo: string;
  source?: string;
}

export const projects: Project[] = [
  {
    title: 'SpaceX Launch Viewer',
    description:
      'A list of SpaceX launches with filter and sort functionality, built on the open source SpaceX API. I started this project to refine my knowledge of React and TypeScript.',
    tags: ['React', 'TypeScript', 'Material UI', 'Sass'],
    image: spacex,
    demo: 'https://gmarriott.github.io/space-x-launch-viewer/',
    source: 'https://github.com/gmarriott/space-x-launch-viewer',
  },
  {
    title: 'Movie Search App',
    description:
      'A movie search app that fetches real-time data from The Movie Database (TMDb) API. Building the search, dynamic routing and data rendering gave me hands-on experience with RESTful API integration in a frontend application.',
    tags: ['React', 'TypeScript', 'Styled Components', 'Vite'],
    image: movieSearch,
    demo: 'https://gmarriott.github.io/movie-search/',
    source: 'https://github.com/gmarriott/movie-search',
  },
  {
    title: 'Tutorful Landing Experience',
    description:
      'At Tutorful I was part of a small team that rebuilt the landing page for potential students, making the experience as smooth as possible. We used Lighthouse throughout to optimise performance, accessibility and user experience.',
    tags: ['Vue', 'TypeScript', 'Lighthouse'],
    image: tutorful,
    demo: 'https://tutorful.co.uk/search/maths',
  },
  {
    title: 'Truck Run',
    description:
      'A simple 2D side-scroller where you drive a truck as far as possible without crashing, inspired by the games I played when I was younger. I made it at Sheffield Hallam University as part of a 30 day JavaScript challenge.',
    tags: ['JavaScript', 'HTML Canvas'],
    image: truckRun,
    demo: 'https://gmarriott.github.io/truck-run/',
    source: 'https://github.com/gmarriott/truck-run',
  },
  {
    title: 'VR - Learning the Basics',
    description:
      'A VR view that displays data on developer demand. Being gifted a Google Daydream View by a fellow developer got me excited about the possibilities of VR, and this project taught me the basics of developing for it.',
    tags: ['JavaScript', 'A-Frame', 'WebVR'],
    image: vr,
    demo: 'https://gmarriott.github.io/vr-uk-visualization/',
    source: 'https://github.com/gmarriott/vr-uk-visualization',
  },
];
