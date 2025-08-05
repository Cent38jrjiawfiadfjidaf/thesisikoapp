import { Routes } from '@angular/router';
import { AboutUs } from './about-us/about-us';
import { HeroSection } from './about-us/hero-section/hero-section';
import { MissionGoalsSection } from './about-us/mission-goals-section/mission-goals-section';

export const routes: Routes = [
  // Default route to the hero section component
  { path: '', component: HeroSection },
  // Route for the about us page
  { path: 'about-us', component: AboutUs },
  // Route for the mission and goals page
  { path: 'mission-goals', component: MissionGoalsSection },
  // Wildcard route to redirect to the home page if a URL is not found
  { path: '**', redirectTo: '' }
];
