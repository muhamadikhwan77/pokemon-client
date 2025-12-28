import { Navigate } from "react-router-dom";

const ProutectedRoute = (props) => {
  const fakeAuth = true;

  if (!fakeAuth) return <Navigate to="/login" />;

  return props.children;
};

export default ProutectedRoute;
