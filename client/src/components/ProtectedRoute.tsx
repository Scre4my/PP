import { Route, Redirect } from "wouter";
import { useAppSelector } from "@/store/hooks";
import type { UserRole } from "@shared/schema";

interface Props {
  path: string;
  roles?: UserRole[];
  children: React.ReactNode;
}

export function ProtectedRoute({ path, roles, children }: Props) {
  const { isAuthenticated, currentRole } = useAppSelector(
    (state) => state.auth
  );

  if (!isAuthenticated) {
    return <Redirect to="/login" />;
  }

  if (roles && !roles.includes(currentRole)) {
    return <Redirect to="/" />;
  }

  return <Route path={path}>{children}</Route>;
}
