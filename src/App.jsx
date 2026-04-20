function App() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#0f172a',
        color: 'white',
        fontFamily: 'Arial, sans-serif',
        textAlign: 'center',
        padding: '20px',
      }}
    >
      <h1 style={{ fontSize: '3rem', marginBottom: '10px' }}>
        Build a Web Application
      </h1>
      <h2 style={{ fontSize: '2rem', color: '#38bdf8', marginBottom: '20px' }}>
        Collin Burns
      </h2>
      <p style={{ fontSize: '1.2rem', maxWidth: '700px' }}>
        This React application is connected to AWS Amplify and running locally.
      </p>
      <p style={{ fontSize: '1rem', marginTop: '10px' }}>
        Completed for submission.
      </p>
    </div>
  )
}

export default App
