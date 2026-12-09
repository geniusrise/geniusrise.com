import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom"

import { Cell, Grid } from "styled-css-grid"
import { functions } from "../../config/navigation"
import { getMockUser } from "../../mockAuth"
import styles from "./landing.module.css"

const terminal = [
    "$ geniusrise deploy --model llama-3.1-8b-instruct --gpu a100 --cloud aws",
    "▸ resolving recipe  ·  vLLM  ·  fp8  ·  gpu.a100.1",
    "▸ provisioning node in aws-ap-south-1",
    "▸ pulling weights  ██████████████████  100%",
    "▸ uvicorn listening on 0.0.0.0:8080",
    "",
    "$ curl https://your-endpoint/v1/chat/completions \\",
    "    -H 'Authorization: Bearer grsk_••••••••••••••••' \\",
    "    -d '{\"model\": \"llama-3.1-8b-instruct\", \"messages\": [...]}'",
    "",
    "200 OK   42ms   tokens_in=118  tokens_out=64",
    "✓ 2 pods live   ·   budget 34% used   ·   spot with on-demand fallback",
]

const pillars = [
    {
        n: "01",
        title: "any model",
        body: "Text, vision, audio, speech and embeddings. Pick from the catalog or point at your own Hugging Face weights.",
    },
    {
        n: "02",
        title: "any task",
        body: "Chat, classification, summarization, translation, transcription, text to speech: each one is a ready-made deployment recipe.",
    },
    {
        n: "03",
        title: "your hardware",
        body: "Your cloud account or your own machines. GPUs dial out over mTLS, so nodes behind NAT work without inbound ports.",
    },
    {
        n: "04",
        title: "hard budget",
        body: "One budget number. Alert at 80%, freeze scale-ups at 90%, scale to zero at 95%. Spot instances with on-demand fallback.",
    },
]

const categories = ["text", "vision", "audio"] as const

const Landing = () => {
    const [signedIn, setSignedIn] = useState(false)
    useEffect(() => setSignedIn(getMockUser() !== null), [])

    const tasks = categories.flatMap(c => functions[c].filter((f: any) => f.enabled))

    return (
        <div className={styles.page}>
            <header className={styles.topbar}>
                <Link to="/" className={styles.wordmark}>
                    geniusrise<span className={styles.cursor}>▮</span>
                </Link>
                <nav className={styles.nav}>
                    <a href="#tasks">tasks</a>
                    <a href="#how">how it works</a>
                    <a href="https://docs.geniusrise.com">docs</a>
                    <a href="https://github.com/geniusrise/geniusrise">github</a>
                </nav>
                <Link to={signedIn ? "/" : "/login"} className={styles.cta}>
                    {signedIn ? "open dashboard →" : "open console →"}
                </Link>
            </header>

            <section className={styles.hero}>
                <div className={styles.heroCopy}>
                    <span className={styles.kicker}>// open models · your infrastructure · apache-2.0</span>
                    <h1>
                        RUN OPEN MODELS
                        <br />
                        ON YOUR OWN
                        <br />
                        <em>HARDWARE.</em>
                    </h1>
                    <p className={styles.lead}>
                        One binary, one yaml, one OpenAI-compatible endpoint. Deploy LLMs, speech and vision models to your cloud or homelab,
                        autoscaled inside a budget you set.
                    </p>
                    <div className={styles.actions}>
                        <Link to={signedIn ? "/" : "/login"} className={styles.primary}>
                            {signedIn ? "dashboard →" : "try the console →"}
                        </Link>
                        <a href="https://docs.geniusrise.com/quickstart/" className={styles.ghost}>
                            quickstart
                        </a>
                    </div>
                    <div className={styles.stats}>
                        <div>
                            <strong>{tasks.length}</strong>
                            <span>tasks</span>
                        </div>
                        <div>
                            <strong>100k+</strong>
                            <span>models</span>
                        </div>
                        <div>
                            <strong>5</strong>
                            <span>clouds</span>
                        </div>
                        <div>
                            <strong>0</strong>
                            <span>data sent to us</span>
                        </div>
                    </div>
                </div>
                <pre className={styles.term}>
                    <code>
                        {terminal.map((line, i) => (
                            <span key={i} className={styles.line} style={{ animationDelay: `${0.15 + i * 0.12}s` }}>
                                {line || " "}
                            </span>
                        ))}
                    </code>
                </pre>
            </section>

            <div className={styles.ticker} aria-hidden="true">
                <div className={styles.tickerTrack}>
                    {[...tasks, ...tasks].map((t: any, i: number) => (
                        <span key={i}>
                            {t.function_name} <i>✦</i>
                        </span>
                    ))}
                </div>
            </div>

            <section className={styles.pillars}>
                {pillars.map(p => (
                    <div key={p.n} className={styles.pillar}>
                        <span className={styles.pillarN}>{p.n}</span>
                        <h3>{p.title}</h3>
                        <p>{p.body}</p>
                    </div>
                ))}
            </section>

            <section id="tasks" className={styles.tasks}>
                <div className={styles.sectionHead}>
                    <h2>task index</h2>
                    <span className={styles.kicker}>// {tasks.length} deployable recipes · click to open in the console</span>
                </div>
                {categories.map(c => (
                    <div key={c} className={styles.taskGroup}>
                        <span className={styles.taskCat}>{c}</span>
                        <Grid columns={c === "text" ? 5 : "repeat(auto-fit, minmax(180px, 1fr))"} gap="1px">
                            {functions[c]
                                .filter((f: any) => f.enabled)
                                .map((f: any) => (
                                    <Cell key={f.function_name}>
                                        <Link to={f.link} className={styles.task}>
                                            <span className={styles.taskCode}>{f.function_name}</span>
                                            <span className={styles.taskName}>{f.name}</span>
                                        </Link>
                                    </Cell>
                                ))}
                        </Grid>
                    </div>
                ))}
            </section>

            <section id="how" className={styles.how}>
                <div className={styles.sectionHead}>
                    <h2>how it works</h2>
                </div>
                <div className={styles.steps}>
                    {[
                        ["01", "pick", "Choose a task and a model from the catalog, or bring your own weights."],
                        ["02", "size", "A recipe catalog picks the engine, the quantization and the cheapest GPU class."],
                        ["03", "deploy", "The gateway bootstraps in your cloud. Nodes dial out over mTLS: no inbound ports."],
                        ["04", "call", "Point any OpenAI-compatible client at your endpoint with an API key."],
                    ].map(([n, t, d]) => (
                        <div key={n} className={styles.step}>
                            <span>{n}</span>
                            <h4>{t}</h4>
                            <p>{d}</p>
                        </div>
                    ))}
                </div>
            </section>

            <footer className={styles.footer}>
                <span className={styles.kicker}>apache-2.0</span>
                <a href="https://github.com/geniusrise/geniusrise">geniusrise/geniusrise</a>
                <a href="https://docs.geniusrise.com">docs.geniusrise.com</a>
                <a href="https://huggingface.co/geniusrise">huggingface.co/geniusrise</a>
                <span className={styles.push} />
                <span className={styles.kicker}>© {new Date().getFullYear()} geniusrise</span>
            </footer>
        </div>
    )
}

export default Landing
