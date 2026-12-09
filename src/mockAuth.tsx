import React from "react"
import { Navigate } from "react-router-dom"

// Local stand-in for Cognito: the console is demo-only and the backend is gone,
// so "signing in" just remembers an email in localStorage.

const STORAGE_KEY = "geniusrise.mockUser"

export interface MockUser {
    username: string
    attributes: { given_name: string; family_name: string; email: string }
}

const getMockUser = (): MockUser | null => {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as MockUser) : null
}

const mockSignIn = (email: string): MockUser => {
    const username = email.split("@")[0] || "demo"
    const user: MockUser = {
        username,
        attributes: { given_name: username, family_name: "", email },
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    return user
}

const mockSignOut = () => localStorage.removeItem(STORAGE_KEY)

// Gates a console screen behind the mock sign-in; unauthenticated visitors go to /login.
function withAuthenticator<P extends object>(Component: React.ComponentType<P>) {
    return (props: P) => (getMockUser() ? <Component {...props} /> : <Navigate to="/login" replace />)
}

export { withAuthenticator, getMockUser, mockSignIn, mockSignOut }
