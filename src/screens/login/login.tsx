import React, { useState } from "react"
import { Button } from "react-bulma-components"

import { mockSignIn } from "../../mockAuth"
import styles from "./login.module.css"

function Login() {
    const [email, setEmail] = useState("demo@geniusrise.com")

    return (
        <div className={styles.login}>
            <div className={styles.panel}>
                <span className={styles.kicker}>console access</span>
                <h1>Sign in</h1>
                <p className={styles.lead}>Demo mode: no account needed, the console runs on seeded data.</p>
                <form
                    onSubmit={e => {
                        e.preventDefault()
                        mockSignIn(email)
                        window.location.reload()
                    }}
                >
                    <label htmlFor="email">email</label>
                    <input id="email" type="email" required value={email} onChange={e => setEmail(e.target.value)} />
                    <Button type="submit" color="text">
                        enter console →
                    </Button>
                </form>
            </div>
        </div>
    )
}

export default Login
