import { auth } from "@/lib/auth";
import LoginButton from "@/components/LoginButton";
import LogoutButton from "@/components/LogoutButton";
import Profile from "@/components/Profile";

export default async function Home() {
  const session = await auth.getSession();
  const user = session?.user;

  // const accessToken = auth?.getAccessToken();

  // console.log(accessToken);

  return (
    <div className="app-container">
      <div className="main-card-wrapper">
        {/* <img
          src="https://cdn.auth0.com/quantum-assets/dist/latest/logos/auth0/auth0-lockup-en-ondark.png"
          alt="Auth0 Logo"
          className="auth0-logo"
        /> */}
        <h1 className="main-title">OAuth 2.0 and OIDC Upskill</h1>
        
        <div className="action-card">
          {user ? (
            <div className="logged-in-section">
              <p className="logged-in-message">✅ Successfully logged in!</p>
              <Profile />
              <a href='/tasks'>TO-DO List</a>
              <LogoutButton />
            </div>
          ) : (
            <>
              <p className="action-text">
                Welcome! Please log in to access your protected content.
              </p>
              <LoginButton />
            </>
          )}
        </div>
      </div>
    </div>
  );
}