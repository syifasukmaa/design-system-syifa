import { mount } from 'svelte';
import '../tailwind/syifa.css';
import '../themes/portofolio.css';
import LandingExample from './LandingExample.svelte';

mount(LandingExample, { target: document.getElementById('app') });
