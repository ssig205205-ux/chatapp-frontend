import ChatHeader from "./components/chatHeader";
import MsgSender from "./components/msgSender";
import MsgPart from "./components/msgPart";
import { useParams } from "react-router-dom";
import { useEffect, useState, useContext, useRef } from "react";
import { AuthContext } from "./contexts/authContext";
import { userOnline } from "./contexts/onlineContext";
import { socket } from "./socket";
import MessagePageLoading from "./components/loadingMessage.";

export default function ChatPages() {
  const { user2Name, roomId, otherUserId } = useParams();
  const [messages, setMessages] = useState([]);
  const { user } = useContext(AuthContext);
  const { onlineUser } = useContext(userOnline);
  const [messageData, setMessageData] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const id = user?.user?._id;
  // console.log("ChatPages user ID:", id);

  const containerRef = useRef(null);

  // Fetch messages and join room
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/getMessages/${roomId}`,
          {
            credentials: "include",
          },
        );
        if (!response.ok && response.status === 403) {
          const errorData = await response.json();
          setError(errorData.error || "Access denied");
          setLoading(false)
          return;
        }
        const data = await response.json();
        // console.log("Fetched messages:", data);
        setLoading(false);
        setMessages(data);
        setError(null); // Clear any previous errors on successful fetch
      } catch (err) {
        // console.error(err);
        console.log("Error fetching messages:", err);
      }
    };

   
    fetchMessages();

    // Join the room
    socket.emit("joinRoom", roomId);

    const handleReceiveMessage = (data) => {
      // console.log("Received:", data);

      // Ignore messages from other rooms (optional but recommended)
      if (data.roomId !== roomId) return;

      setMessages((prev) => [...prev, data]);
    };

    socket.on("receive-message", handleReceiveMessage);

    return () => {
      socket.off("receive-message", handleReceiveMessage);

      // If your server supports leaving rooms
      socket.emit("leaveRoom", roomId);
    };
  }, [roomId]);

  useEffect(() => {
  //   console.log({
  //     messageData,
  //     id,
  //     roomId,
  //   });

    socket.emit("send-message", {
      roomId: roomId,
      senderId: id,
      message: messageData,
    });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messageData]);

  // Auto scroll
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  // console.log(typeof otherUserId, "otherUserid");

  const [state, setState] = useState(null);

  useEffect(() => {
    if (otherUserId === "undefined") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setState("group");
    } else {
      const isOnline = onlineUser.find((e) => e.userID === otherUserId);
      setState(isOnline);
    }
  }, [otherUserId, onlineUser]);

  

  return (
    <div className="chatBoxBackground">
      <ChatHeader
        user2Name={user2Name}
        isOnline={state}
        error={error}
        otherUserId={otherUserId}
        groupId={roomId}
      />

      <div className="msgContainer" ref={containerRef}>
        {loading ? (
          <div className="loadingDiv Div2">
            <MessagePageLoading />
          </div>
        ) : (
          <div className="msgList">
            {messages.length > 0 ? (
              messages.map((msg, index) => (
                <MsgPart
                  key={msg._id || index}
                  sender={msg.senderId}
                  message={msg.massage}
                  senderName={msg.senderName}
                />
              ))
            ) : error ? (
              <div className="emptyChat">
                <h3>{error}</h3>
                <p>Unblock To Send Message!</p>
              </div>
            ) : (
              <div className="emptyChat">
                <h3>No messages yet</h3>
                <p>Start a conversation and say hello!</p>
              </div>
            )}
          </div>
        )}
      </div>

      <MsgSender
        setMessageData={setMessageData}
        error={error}
        otherUserId={otherUserId}
      />
    </div>
  );
}
