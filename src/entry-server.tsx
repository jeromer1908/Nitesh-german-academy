import { renderToString } from 'react-dom/server';
import App from './App';
import { buildJsonLd } from '@/lib/seo';

export function render() {
  return { html: renderToString(<App />), jsonLd: buildJsonLd() };
}
