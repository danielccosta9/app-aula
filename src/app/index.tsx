import React, { useState } from "react";
import Login from "./screens/login";
import Splash from "./screens/splash";

export default function Home() {
    const [isSplashFinished, setIsSplashFinished] = useState(false);

    if (!isSplashFinished) {
        return <Splash onFinish={() => setIsSplashFinished(true)} />;
    }

    return (
        <Login />
    );
}