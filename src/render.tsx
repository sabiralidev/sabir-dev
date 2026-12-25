import { StaticRouter } from 'react-router-dom';
import { renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import { paths, metadata } from './routes';

export const pages = paths;
export { metadata };
export function render(path: string) {
  const { title, description, canonical, image, type, noindex, jsonLd } =
    metadata(path);

  const head = renderToStaticMarkup(
    <>
      <title>{title}</title>
      <link rel="canonical" href={canonical} />
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={
          noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'
        }
      />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:image:alt" content={title} />
      <meta name="twitter:image:alt" content={title} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content="SabirAliDev" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      {!noindex && (
        <script
          type="application/ld+json"
          data-seo-jsonld="true"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />
      )}
    </>,
  );
  const body = renderToStaticMarkup(
    <StaticRouter location={path}>
      <App path={path} />
    </StaticRouter>,
  );
  return { head, body };
}
