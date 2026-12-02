import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';

const fontRoot = resolve(process.cwd(), 'node_modules/@fontsource');

const poppinsBold = readFileSync(
  resolve(fontRoot, 'poppins/files/poppins-latin-700-normal.woff')
);
const jakartaRegular = readFileSync(
  resolve(fontRoot, 'plus-jakarta-sans/files/plus-jakarta-sans-latin-400-normal.woff')
);
const jakartaBold = readFileSync(
  resolve(fontRoot, 'plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff')
);
const jetbrainsMedium = readFileSync(
  resolve(fontRoot, 'jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff')
);

export interface NusaCoreOgInput {
  kicker: string;
  title: string;
  hook: string;
  badge: string;
  slugLabel: string;
  imagePublicPath: string;
}

export async function renderNusaCoreOgPng(input: NusaCoreOgInput): Promise<Buffer> {
  const abs = resolve(process.cwd(), 'public', input.imagePublicPath.replace(/^\/+/, ''));
  const jpegBuf = await sharp(abs)
    .resize(440, 460, { fit: 'cover', position: 'center' })
    .jpeg({ quality: 84 })
    .toBuffer();
  const photoDataUri = `data:image/jpeg;base64,${jpegBuf.toString('base64')}`;

  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#081224',
          color: '#F8FAFC',
          fontFamily: 'Plus Jakarta Sans',
        },
        children: [
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: '68px',
                padding: '0 54px',
                backgroundColor: '#0C1A33',
                borderBottom: '2px solid #2563EB',
                color: '#F8FAFC',
              },
              children: [
                {
                  type: 'span',
                  props: {
                    style: {
                      fontFamily: 'Poppins',
                      fontSize: '20px',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      color: '#F8FAFC',
                    },
                    children: 'NUSA CORE GLOBAL SOLUTIONS',
                  },
                },
                {
                  type: 'span',
                  props: {
                    style: {
                      fontFamily: 'Plus Jakarta Sans',
                      fontSize: '15px',
                      fontWeight: 700,
                      color: '#60A5FA',
                    },
                    children: input.kicker,
                  },
                },
              ],
            },
          },
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-between',
                flex: 1,
                padding: '44px 54px',
              },
              children: [
                {
                  type: 'div',
                  props: {
                    style: {
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      width: '620px',
                      height: '100%',
                      paddingRight: '28px',
                    },
                    children: [
                      {
                        type: 'div',
                        props: {
                          style: { display: 'flex', flexDirection: 'column' },
                          children: [
                            {
                              type: 'div',
                              props: {
                                style: {
                                  fontFamily: 'Poppins',
                                  fontSize: '42px',
                                  fontWeight: 700,
                                  lineHeight: 1.15,
                                  color: '#F8FAFC',
                                  letterSpacing: '-0.02em',
                                },
                                children: input.title,
                              },
                            },
                            {
                              type: 'div',
                              props: {
                                style: {
                                  marginTop: '18px',
                                  fontSize: '22px',
                                  lineHeight: 1.45,
                                  color: '#CBD5E1',
                                },
                                children: input.hook,
                              },
                            },
                          ],
                        },
                      },
                      {
                        type: 'div',
                        props: {
                          style: {
                            display: 'flex',
                            flexDirection: 'column',
                            paddingTop: '18px',
                            borderTop: '2px solid #1E3A8A',
                          },
                          children: [
                            {
                              type: 'span',
                              props: {
                                style: {
                                  fontFamily: 'Poppins',
                                  fontSize: '26px',
                                  fontWeight: 700,
                                  color: '#60A5FA',
                                },
                                children: input.badge,
                              },
                            },
                            {
                              type: 'span',
                              props: {
                                style: {
                                  marginTop: '6px',
                                  fontFamily: 'JetBrains Mono',
                                  fontSize: '15px',
                                  color: '#E2E8F0',
                                },
                                children: input.slugLabel,
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  type: 'div',
                  props: {
                    style: {
                      display: 'flex',
                      width: '440px',
                      height: '100%',
                      borderRadius: '14px',
                      overflow: 'hidden',
                      border: '2px solid #334155',
                    },
                    children: [
                      {
                        type: 'img',
                        props: {
                          src: photoDataUri,
                          width: 440,
                          height: 472,
                          style: { width: '440px', height: '100%', objectFit: 'cover' },
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Poppins', data: poppinsBold, weight: 700, style: 'normal' },
        { name: 'Plus Jakarta Sans', data: jakartaRegular, weight: 400, style: 'normal' },
        { name: 'Plus Jakarta Sans', data: jakartaBold, weight: 700, style: 'normal' },
        { name: 'JetBrains Mono', data: jetbrainsMedium, weight: 500, style: 'normal' },
      ],
    }
  );

  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}
