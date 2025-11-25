// Entry point for the JavaScript code
import { uploadSection } from './components/uploadSection.js';
import { chatSection } from './components/chatSection.js';
import { notesList } from './components/notesList.js';

const init = () => {
    // Initialize components
    uploadSection();
    chatSection();
    notesList();

    // Set up event listeners and other initialization logic here
};

document.addEventListener('DOMContentLoaded', init);