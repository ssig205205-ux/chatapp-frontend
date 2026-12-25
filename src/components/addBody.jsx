
import searchIcon from "../assets/searchIcon.png";
import { SearchIcon, X } from "lucide-react";
import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../contexts/authContext";
import { useNavigate, useParams } from "react-router-dom";
import { QrResult } from "../contexts/qrContext";
import Avvvatars from "avvvatars-react";
export default function Fbody() {
  const [showResult, setShowResult] = useState(false);
  const [email, setEmail] = useState("");
  const [userData, setData] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [adding, setAdding] = useState(false);
  
  

  const { groupId } = useParams();
  const { user } = useContext(AuthContext);
  const { result } = useContext(QrResult);

  const userId = user?.user?._id;
  const userName = user?.user?.name;

  const navigate = useNavigate();

  // Add Group Member
  const CreateRoom = async (e) => {
    e.preventDefault();

    if (!userData._id || adding) return;

    setError("");
    setAdding(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/addGroupMember`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            groupId,
            userId: userData._id,
          }),
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setShowResult(false);
        throw new Error(data.message);  
      }
      

      navigate(-1);
    } catch (error) {
      setShowResult(false);
      setError(error.message || "Failed to add member");
    } finally {
      setAdding(false);
    }
  };

  // Input Change
  const handleChange = (e) => {
    setEmail(e.target.value);
  };

  // Search User
  const handleClick = async (e, searchEmail = email) => {
    if (e) e.preventDefault();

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
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      setData(data);
      setShowResult(true);
    } catch (error) {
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
          <h1 className="fT1">Add Member</h1>
          <p className="fT2">
            Connect More. Share More. Enjoy Together.
          </p>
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
        {loading || adding ? (
          <div className="fResult">
            <h1 className="fresult">
              {adding ? "Adding member..." : "Searching..."}
            </h1>
          </div>
        ) : error ? (
          <div className="fResult ferror">
            <h1 className="fresult">{error}</h1>
          </div>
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
                      value={userData.name || "User"}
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

              <button
                type="button"
                className="fResultBt"
                onClick={CreateRoom}
                disabled={adding}
              >
                Add Contacts
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
