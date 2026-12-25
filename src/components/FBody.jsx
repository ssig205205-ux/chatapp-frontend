import searchIcon from "../assets/searchIcon.png";
import { SearchIcon, X } from "lucide-react";
import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../contexts/authContext";
import { useNavigate } from "react-router-dom";
import { QrResult } from "../contexts/qrContext";
import Avvvatars from "avvvatars-react";

export default function Fbody() {
  const [showResult, setShowResult] = useState(false);
  const [email, setEmail] = useState("");
  const [userData, setData] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { user } = useContext(AuthContext);
  const { result } = useContext(QrResult);

  const userId = user?.user?._id;
  const userName = user?.user?.name;

  const navigate = useNavigate();

  // Create Room
  const CreateRoom = async (e) => {
    e.preventDefault();

    if (!userData._id) return;

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/createRoom`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userOneID: userId,
            userTwoID: userData._id,
          }),
          credentials: "include",
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      const names = data.roomName.split("&");
      const otherUserName = names.find((name) => name !== userName);

      navigate(`/chatPages/${otherUserName}/${data._id}/${userData._id}`, {
        state: {
          from: "/",
        },
      });
    } catch (error) {
      console.log(error);
      setError(error.message || "Failed to create room");
    }
  };

  // Input Change
  const handleChange = (e) => {
    setEmail(e.target.value);
  };

  // Search User
  const handleClick = async (e, searchEmail = email) => {
    if (e) {
      e.preventDefault();
    }

    setError("");
    setShowResult(false);
    setData({});

    if (!searchEmail.trim()) return;

    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/findUser`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: searchEmail,
          }),
          credentials: "include",
        },
      );

      const data = await response.json();

      if (!response.ok) {
        console.log(data.message);
        setError(data.message || "Something went wrong" || data.error);
        setData(data.user || {});
        return;
      }

      setData(data);
      setShowResult(true);
    } catch (error) {
      console.log(error);
      setError(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // QR Scanner Search
  useEffect(() => {
    if (!result) return;

    const qrEmail = result.toString();

    setEmail(qrEmail);
    handleClick(null, qrEmail);
  }, [result]);

  // Reset
  const handleReset = () => {
    setShowResult(false);
    setEmail("");
    setData({});
    setError("");
  };

  return (
    <div className="fbody">
      <div className="fTitle">
        <img src={searchIcon} alt="searchIcon" width={40} />

        <div>
          <h1 className="fT1">Find Your Friends</h1>
          <p className="fT2">search and connect with people you love</p>
        </div>
      </div>

      <hr />

      <form className="fSearch" onSubmit={handleClick}>
        <input
          placeholder="enter email"
          type="email"
          value={email}
          className="fInput"
          onChange={handleChange}
          required
        />

        <button className="fbt" type="submit" disabled={loading}>
          <SearchIcon />
        </button>
      </form>

      <div className="fResultContainer">
        {loading ? (
          <div className="fResult">
          <div className="searchingContainer">
            <h1 className="searchingText">
              Searching<span className="searchingDots">...</span>
            </h1>
          </div></div>
        ) : showResult ? (
          <div className="fResult">
            <div className="resultTitle">
              <h1 className="fresult">Result</h1>

              <X className="X" onClick={handleReset} />
            </div>

            <hr className="hr2" />

            <div className="fResultDiv">
              <div className="chatBoxContent">
                <div className="imgOnline">
                  <div className="avatar">
                    <Avvvatars
                      value={userData.name}
                      size={50}
                      className="avatar"
                    />
                  </div>

                  <div className="onlineStatus"></div>
                </div>

                <div className="chatBoxText">
                  <h1>{userData.name}</h1>
                  <p>{userData.email}</p>
                </div>
              </div>

              <button type="button" className="fResultBt" onClick={CreateRoom}>
                Add Contacts
              </button>
            </div>
          </div>
        ) : error ? (
          <div className="fResult ferror">
            <X className="X2" onClick={handleReset} />
            <h1 className="fresult">{error}</h1>
          </div>
        ) : null}
      </div>
    </div>
  );
}
