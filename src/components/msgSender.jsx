import { Send } from "lucide-react";
import { useState } from "react";
import { useContext } from "react";
import { funcitons } from "../contexts/functionContext";
export default function MsgSender({ setMessageData, error, otherUserId }) {
  const [msg, setMsg] = useState("");
  const { alerts, leaveMember, blockUser, unblockUser } = useContext(funcitons);
  const handleChange = (e) => {
    setMsg(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (msg === "") {
      console.log("msg is required");
      return;
    }
    setMessageData(msg);
    setMsg("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (msg === "") {
        alert('message is require');
        return;
      }
      setMessageData(msg);
      setMsg("");
    }
  };

  const isblock = error === "You have blocked this user";
  const handleBlockUser = async () => {
    if (isblock) {
      if (confirm("Are you sure you want to unblock this user?")) {
        await unblockUser(otherUserId);
        window.location.reload(); // Refresh the page to update the UI
      }
    }
  };
  return (
    <div className="msgSenderContainer">
      <form onSubmit={handleSubmit} className="sendForm">
        {isblock ? (
          <div className="blocked" onClick={handleBlockUser}>
            <p>Unblock</p>
          </div>
        ) : (
          <>
            <textarea
              rows="1"
              className="msgInput"
              placeholder="Message"
              onChange={handleChange}
              value={msg}
              onKeyDown={handleKeyDown}
            />
            <button className="sendBt">
              <Send />
            </button>
          </>
        )}
      </form>
    </div>
  );
}
