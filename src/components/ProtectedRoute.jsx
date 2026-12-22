
import { Redirect, Route, useLocation } from "react-router-dom";

function ProtectedRoute({ component: Component, ...rest }) {
  const location = useLocation();

  const token =
    localStorage.getItem("authToken") ||
    sessionStorage.getItem("authToken");

  return (
    <Route
      {...rest}
      render={(props) =>
        token ? (
          <Component {...props} />
        ) : (
          <Redirect
            to={{
              pathname: "/login",
              state: { from: location.pathname },
            }}
          />
        )
      }
    />
  );
}

export default ProtectedRoute;
