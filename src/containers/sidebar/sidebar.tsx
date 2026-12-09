/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom"

import { Button, Tabs } from "react-bulma-components"
import { Grid, Cell } from "styled-css-grid"

import { device, is4K } from "../../utils"
import logo from "../../assets/logo.png"
import styles from "./sidebar.module.css"
import { functions } from "../../config/navigation"
import { mockSignOut } from "../../mockAuth"
import acid from "../../themes/acid"
import ember from "../../themes/ember"
import ice from "../../themes/ice"
import violet from "../../themes/violet"

const themes: any[] = [acid, ember, ice, violet]
const themeNames = ["acid", "ember", "ice", "violet"]

function useTheme(theme: number) {
    const t = themes[theme % themes.length]
    for (const key in t) {
        document.documentElement.style.setProperty(`--${key}`, t[key])
    }
}

const Sidebar = () => {
    const [theme, setTheme] = useState(() => parseInt(localStorage.getItem("geniusrise.demo.theme") || "0") % 4)
    const [prevtheme, setPrevTheme] = useState(() => parseInt(localStorage.getItem("geniusrise.demo.theme") || "0") % 4)
    useTheme(theme)

    const [activeTab, setActiveTab] = useState("text") // Default tab is 'text'

    useEffect(() => {
        // Demo mode: theme is local (localStorage), no user preference to sync.
        setPrevTheme(theme)
    }, [])

    useEffect(() => {
        setPrevTheme(theme)
    }, [theme])

    const renderFunctions = (category: string) => {
        return (
            <Grid columns={device === "smartphone" ? 1 : 2}>
                {functions[category].map((d: any) => {
                    return (
                        <Cell center middle>
                            <Link className={styles.sidebarLink} to={d.enabled ? d.link : "#"}>
                                {d.function_name}
                                {device === "smartphone" ? (
                                    <></>
                                ) : device === "tablet" ? (
                                    <></>
                                ) : device === "desktop" && is4K ? (
                                    <div className={styles.sidebarLinkName}>{d.name}</div>
                                ) : (
                                    <div className={styles.sidebarLinkName}>{d.name}</div>
                                )}
                            </Link>
                        </Cell>
                    )
                })}
            </Grid>
        )
    }

    return (
        <div className={styles.container}>
            <div className={styles.sidebar}>
                <div className={styles.logo}>
                    <img src={logo} alt="logo"></img>
                </div>
                <Grid columns={1}>
                    <Cell center middle>
                        <Link className={styles.commonLinks} to="/">
                            Dashboard <span className={styles.rightAlign}>🢧</span>
                        </Link>
                    </Cell>
                </Grid>
                <div className={styles.tabs}>
                    <Grid className={styles.tabGrid} columns={3}>
                        <Cell onClick={() => setActiveTab("text")} className={activeTab === "text" ? styles.activeTab : ""} center middle>
                            Text
                        </Cell>
                        <Cell onClick={() => setActiveTab("vision")} className={activeTab === "vision" ? styles.activeTab : ""} center middle>
                            Vision
                        </Cell>
                        <Cell onClick={() => setActiveTab("audio")} className={activeTab === "audio" ? styles.activeTab : ""} center middle>
                            Audio
                        </Cell>
                    </Grid>
                    {renderFunctions(activeTab)}
                </div>
                <Grid columns={4} className={styles.footer}>
                    <Cell center middle>
                        <div className={styles.themeSwitcher}>
                            <Link to="/" onClick={() => {
                                mockSignOut(); window.location.assign('/')
                            }}>Logout</Link>
                        </div>
                    </Cell>
                    <Cell center middle>
                        <div className={styles.themeSwitcher}>
                            <Link to="/account">Account</Link>
                        </div>
                    </Cell>
                    <Cell center middle>
                        <div className={styles.themeSwitcher}>
                            <Link to="/billing">Billing</Link>
                        </div>
                    </Cell>
                    <Cell center middle>
                        <div className={styles.themeSwitcher} onClick={() => {
                            const next = (theme + 1) % themes.length
                            setTheme(next)
                            localStorage.setItem("geniusrise.demo.theme", String(next))
                        }}>
                            <p>theme: {themeNames[theme]}</p>
                        </div>
                    </Cell>
                </Grid>
            </div>
        </div>
    )
}

export default Sidebar
