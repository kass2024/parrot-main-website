export default function SimpleLoginPage() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Admin Login - Simple Test</h1>
      <p>This is a simple test page to verify the route works.</p>
      <form>
        <div style={{ marginBottom: '10px' }}>
          <label>Username:</label>
          <input type="text" style={{ marginLeft: '10px', padding: '5px' }} />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Password:</label>
          <input type="password" style={{ marginLeft: '10px', padding: '5px' }} />
        </div>
        <button type="submit" style={{ padding: '10px 20px', backgroundColor: 'blue', color: 'white' }}>
          Login
        </button>
      </form>
      <p style={{ marginTop: '20px' }}>
        <a href="/" style={{ color: 'blue' }}>← Back to Home</a>
      </p>
    </div>
  );
}
