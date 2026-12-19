import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {initPWAServiceWorker} from './utils/usePWAInstall.ts';

initPWAServiceWorker();

createRoot(document.getElementById('root')!).render(<App />);
