import { Navigate } from "react-router-dom"
import { useAppSelector } from "@/store/hooks"

export default function ProtectedRoute({ children }: any) {
  const { isAuthenticated } = useAppSelector((state) => state.auth)

  if (!isAuthenticated) {
    return <Navigate to="/login" />
  }

  return children
}
