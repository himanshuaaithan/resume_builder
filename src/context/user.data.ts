import { useState } from "react";


export async function getUserData(data: object) {
    const [userData, setUserData] = useState({});
    setUserData(data);
    return userData;
}   