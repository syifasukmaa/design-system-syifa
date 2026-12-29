import { mount } from 'svelte';
import '../tailwind/syifa.css';
import ComponentPreview from './ComponentPreview.svelte';

mount(ComponentPreview, { target: document.getElementById('app') });
