



export default function LoadingScreen() {
  return (
    <div className="chatter-loading">
      <div className="loading-logo">
        <img
            src="https://cdn-icons-png.flaticon.com/512/4712/4712027.png"
            alt="Logo"
            className="IconImg"
          />
      </div>

      <h1>Chatter</h1>

      <p>More members, More Fun.</p>

      <div className="loading-dots">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}
