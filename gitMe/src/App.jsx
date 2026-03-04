import { useState } from "react";
import LoginPage  from "./pages/Login";
import SignupPage from "./pages/Signup";
import Sidebar    from "./components/layout/Sidebar";
import { layoutStyles } from "./styles/theme";
import { pageMap }      from "./routes/AppRoutes";

export default function App() {
  // "signup" | "login" | "app"
  const [screen, setScreen] = useState("signup");
  const [page,   setPage]   = useState("feed");

  if (screen === "signup") {
    return (
      <SignupPage
        onSignup={() => { setPage("feed"); setScreen("app"); }}
        onGoToLogin={() => setScreen("login")}
      />
    );
  }

  if (screen === "login") {
    return (
      <LoginPage
        onLogin={() => { setPage("feed"); setScreen("app"); }}
        onGoToSignup={() => setScreen("signup")}
      />
    );
  }

  return (
    <div style={layoutStyles.app}>
      <Sidebar page={page} setPage={setPage} onLogout={() => setScreen("login")} />
      <div style={layoutStyles.main}>
        {pageMap[page]}
      </div>
    </div>
  );
}