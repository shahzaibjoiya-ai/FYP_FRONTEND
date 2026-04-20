import Head from 'next/head'
import DetectionForm from '../components/DetectionForm'

export default function Home() {
  return (
    <>
      <Head>
        <title>Deepfake Detection</title>
        <meta name="description" content="Detect deepfake images and videos" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f5f5f5' }}>
        <div>
          <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#333' }}>
            Deepfake Detection System
          </h1>
          <DetectionForm />
        </div>
      </main>
    </>
  )
}
