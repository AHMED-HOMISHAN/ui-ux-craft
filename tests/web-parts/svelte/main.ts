import { mount } from 'svelte';
import './craft/ui-craft.css';
import '../demo.css';
import App from './App.svelte';

mount(App, { target: document.querySelector('#app')! });
