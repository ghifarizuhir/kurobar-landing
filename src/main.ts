import { mount } from 'svelte';
import App from './App.svelte';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource/ibm-plex-mono/500.css';
import './styles/tokens.css';
import './styles/global.css';

const app = mount(App, { target: document.getElementById('app')! });
export default app;
