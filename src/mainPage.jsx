import Header from "./components/header"
import RoomContainer from "./components/roomContainer"
import { AuthContext } from "./contexts/authContext";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";

export function MainPage() {
    const navigate = useNavigate();
    const {user} = useContext(AuthContext);
    if(user.message === "User is not authorized" ){
        navigate("/login");
    }
    return (
        <>
        <Header page="mainPage" />
        <RoomContainer />
        </>
    )
}