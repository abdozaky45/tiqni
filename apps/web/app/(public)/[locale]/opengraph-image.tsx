import { ImageResponse } from 'next/og'

// Default social share card for every public page (overridden on blog/project
// detail pages with their own cover image). Rendered with the brand wordmark in
// Latin so glyphs always resolve without loading a custom font.
export const alt = 'Tiqni — app & web development studio'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '90px',
          backgroundColor: '#11111f',
          backgroundImage:
            'radial-gradient(circle at 22% 18%, rgba(79,70,229,0.5), transparent 55%), radial-gradient(circle at 92% 92%, rgba(192,38,211,0.32), transparent 50%)',
          color: '#eef0fa',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div
            style={{
              width: '96px',
              height: '96px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '24px',
              background: 'linear-gradient(135deg, #4f46e5, #c026d3)',
              fontSize: '54px',
              fontWeight: 700,
              color: '#ffffff',
            }}
          >
            T
          </div>
          <div style={{ fontSize: '52px', fontWeight: 700 }}>Tiqni</div>
        </div>
        <div
          style={{
            marginTop: '52px',
            fontSize: '66px',
            fontWeight: 700,
            lineHeight: 1.12,
            maxWidth: '920px',
          }}
        >
          We turn your ideas into successful digital products
        </div>
        <div style={{ marginTop: '34px', fontSize: '32px', color: '#a8abc9' }}>
          Apps · Websites · Tech consulting
        </div>
      </div>
    ),
    { ...size },
  )
}
