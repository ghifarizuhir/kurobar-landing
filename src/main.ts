import { mount } from 'svelte';
import App from './App.svelte';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/inter/latin-600.css';
import './kurobar-ui/tokens.css';
import './styles/tokens.css';
import './styles/global.css';

const app = mount(App, { target: document.getElementById('app')! });
export default app;
