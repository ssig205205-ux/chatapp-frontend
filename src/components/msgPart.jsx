import { useContext } from "react";
import { AuthContext } from "../contexts/authContext";
import Avvvatars from "avvvatars-react";

export default function MsgPart({ sender, message, senderName }) {
  // Log the sender prop
  const { user } = useContext(AuthContext);
  const userId = user?.user?._id; // Use optional chaining to safely access the user ID

  return (
    <>
      {sender !== userId ? (
        <div className="msgBoxContainer">
          <div className="msg sender">
            <Avvvatars value={senderName} size={40} />
            <div className="msgBox rec">
              <p>{message}</p>
              
            </div>
          </div>
        </div>
      ) : (
        <div className="msgBoxContainer ">
          <div className="msg receiver">
            <div className="msgBox sen">
              <p>{message}</p>
            </div>

             <Avvvatars value={senderName} size={40} />
          </div>
        </div>
      )}
    </>
  );
}
