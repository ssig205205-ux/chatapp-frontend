export default function MessagePageLoading() {
  return (
    <div className="chat-loader msg">
      <div className="loading-logo">
        <img
          src="https://cdn-icons-png.flaticon.com/512/4712/4712027.png"
          alt="Logo"
          className="IconImg"
        />
      </div>
      <div className="loader-icon msgIcon">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
}
