import { NextSeo } from 'next-seo';
import Head from 'next/head';
import { useRouter } from 'next/router';

import { AppConfig } from '../utils/AppConfig';
import { organization } from '../utils/schema';

type IMetaProps = {
  title: string;
  description: string;
  schema?: object[];
  noindex?: boolean;
};

const Meta = ({
  title,
  description,
  schema = [],
  noindex = false,
}: IMetaProps) => {
  const { asPath, basePath } = useRouter();
  // asPath, not pathname: a page such as /town-check/[town] needs its real address.
  const path = (asPath.split(/[?#]/)[0] || '').replace(/\/+$/, '');
  const canonical = `${AppConfig.url}${path}/`;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [organization, ...schema],
  };

  return (
    <>
      <Head>
        <meta charSet="UTF-8" key="charset" />
        <meta
          name="viewport"
          content="width=device-width,initial-scale=1"
          key="viewport"
        />
        <link
          rel="apple-touch-icon"
          href={`${basePath}/apple-touch-icon.png`}
          key="apple"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href={`${basePath}/favicon-32x32.png`}
          key="icon32"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href={`${basePath}/favicon-16x16.png`}
          key="icon16"
        />
        <link rel="icon" href={`${basePath}/favicon.ico`} key="favicon" />
        {!noindex && (
          <script
            type="application/ld+json"
            key="schema"
            // Our own constants only, so there is no user input in this script.
            // eslint-disable-next-line react/no-danger
            dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
          />
        )}
      </Head>
      <NextSeo
        title={title}
        description={description}
        noindex={noindex}
        canonical={noindex ? undefined : canonical}
        openGraph={{
          type: 'website',
          title,
          description,
          url: canonical,
          locale: 'en_US',
          site_name: AppConfig.site_name,
          images: [
            {
              url: `${AppConfig.url}/share.png`,
              width: 1200,
              height: 630,
              alt: 'Paragon Software Solutions, Drupal and AI for public websites',
            },
          ],
        }}
        twitter={{ cardType: 'summary_large_image' }}
      />
    </>
  );
};

export { Meta };
