import moment from "moment"

// In-memory demo store: replaces the dead api.geniusrise.com backend.
// State persists in localStorage so creates/deletes survive a reload.

const STORAGE_KEY = "geniusrise.demo.store.v1"

const minutesAgo = (m: number) => moment().subtract(m, "minutes").toISOString()
const daysAgo = (d: number, extraMinutes = 0) => minutesAgo(d * 1440 + extraMinutes)
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`)

const pod = (task: string, unique: string, model: string, cloud: string, pod_size: string, class_name: string, replicas: number, age: string) => ({
    uuid: uid(),
    is_deleted: false,
    created_at: age,
    modified_at: age,
    name: `${task}--${unique}--${model}`,
    status: "Running",
    cluster_ip: `10.${Math.floor(Math.random() * 200) + 10}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 200) + 10}`,
    ports: { http: 8080 },
    replicas,
    labels: { app: "geniusrise" },
    annotations: {},
    namespace: "geniusrise",
    pods: {},
    cloud,
    pod_size,
    class_name,
    task,
})

const seed = () => ({
    services: [
        pod("geniuschat", "helios-gtx", "llama-3.1-8b-instruct", "aws-ap-south-1", "gpu.a100.1", "GPU", 2, daysAgo(3, 40)),
        pod("geniuschat", "nyx-q7m", "mistral-7b-instruct-v0.3", "gcp-asia-south1", "gpu.l4.1", "GPU", 1, daysAgo(1, 300)),
        pod("geniusspeech", "orion-k2p", "xtts-v2", "azure-central-india", "cpu.2xlarge", "CPU", 3, daysAgo(6, 12)),
        pod("geniustxtclass", "vega-r4s", "bert-base-uncased", "aws-ap-south-1", "cpu.xlarge", "CPU", 2, minutesAgo(180)),
        pod("geniuslm", "atlas-m8n", "gpt2-medium", "oci-ap-mumbai-1", "gpu.l4.1", "GPU", 1, daysAgo(12, 90)),
    ],
    jobs: [
        { ...pod("geniusnb", "lyra-x9c", "flan-t5-xl", "aws-ap-south-1", "gpu.a10g.1", "GPU", 1, daysAgo(2, 200)) },
        { ...pod("geniusbulk", "rhea-t3b", "whisper-large-v3", "gcp-asia-south1", "gpu.l4.2", "GPU", 1, daysAgo(4, 500)), status: "Succeeded" },
        { ...pod("geniusbulk", "castor-b6h", "bge-large-en-v1.5", "aws-ap-south-1", "cpu.4xlarge", "CPU", 4, daysAgo(5, 800)), status: "Succeeded" },
    ],
    deployments: [
        { ...pod("geniusdeploy", "talos-p1d", "qwen2.5-7b-instruct", "aws-ap-south-1", "gpu.a100.1", "GPU", 3, daysAgo(8, 30)) },
        { ...pod("geniusdeploy", "eos-f2k", "falcon-7b-instruct", "azure-central-india", "gpu.l4.1", "GPU", 1, daysAgo(9, 60)) },
    ],
    cronjobs: [
        { ...pod("geniuscron", "selene-w3e", "nllb-200-distilled-600M", "gcp-asia-south1", "cpu.2xlarge", "CPU", 1, daysAgo(7, 15)), schedule: "0 2 * * *" },
        { ...pod("geniuscron", "hyperion-j5v", "sentence-transformers-all-MiniLM", "aws-ap-south-1", "cpu.xlarge", "CPU", 1, daysAgo(10, 45)), schedule: "*/15 * * *" },
    ],
    apps: [
        {
            uuid: uid(),
            created_at: daysAgo(20),
            modified_at: minutesAgo(2),
            name: "support-copilot",
            description: "Production key for the support copilot service",
            secret_key: `grsk_${Array.from({ length: 40 }, () => "abcdefghijklmnopqrstuvwxyz0123456789"[Math.floor(Math.random() * 36)]).join("")}`,
            last_used: minutesAgo(2),
            is_active: true,
            owner: "demo",
        },
        {
            uuid: uid(),
            created_at: daysAgo(9),
            modified_at: daysAgo(1),
            name: "batch-transcription",
            description: "Nightly podcast transcription pipeline",
            secret_key: `grsk_${Array.from({ length: 40 }, () => "abcdefghijklmnopqrstuvwxyz0123456789"[Math.floor(Math.random() * 36)]).join("")}`,
            last_used: daysAgo(1),
            is_active: true,
            owner: "demo",
        },
        {
            uuid: uid(),
            created_at: daysAgo(30),
            modified_at: daysAgo(14),
            name: "playground",
            description: "Local experimentation",
            secret_key: `grsk_${Array.from({ length: 40 }, () => "abcdefghijklmnopqrstuvwxyz0123456789"[Math.floor(Math.random() * 36)]).join("")}`,
            last_used: daysAgo(14),
            is_active: false,
            owner: "demo",
        },
    ],
})

type Store = ReturnType<typeof seed>

const load = (): Store => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (raw) return JSON.parse(raw) as Store
    } catch {
        /* fall through to seed */
    }
    const fresh = seed()
    save(fresh)
    return fresh
}

const save = (store: Store) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
    } catch {
        /* private mode: stay in memory */
    }
}

export const store = load()

export const ok = <T>(data: T) => Promise.resolve({ data, status: 200, statusText: "OK", headers: {}, config: {} }) as any

export const list = <K extends keyof Store>(key: K) => ok((store[key] as any[]).filter(x => !x.is_deleted))

export const create = <K extends keyof Store>(key: K, item: any) => {
    const record = {
        uuid: uid(),
        is_deleted: false,
        created_at: new Date().toISOString(),
        modified_at: new Date().toISOString(),
        status: "Running",
        replicas: 1,
        labels: {},
        annotations: {},
        namespace: "geniusrise",
        pods: {},
        cluster_ip: `10.${Math.floor(Math.random() * 200) + 10}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 200) + 10}`,
        cloud: item.deployment_config?.cloud ?? "aws-ap-south-1",
        pod_size: item.deployment_config?.pod_size ?? "gpu.l4.1",
        class_name: /gpu/i.test(item.deployment_config?.pod_size ?? "gpu.l4.1") ? "GPU" : "CPU",
        ...item,
        name: item.name,
    }
    ;(store[key] as any[]).unshift(record)
    save(store)
    return ok(record)
}

export const read = <K extends keyof Store>(key: K, identifier: string) => {
    const found = (store[key] as any[]).find(x => x.uuid === identifier && !x.is_deleted)
    return found ? ok(found) : Promise.reject(new Error("not found"))
}

export const update = <K extends keyof Store>(key: K, identifier: string, patch: any) => {
    const found = (store[key] as any[]).find(x => x.uuid === identifier)
    if (!found) return Promise.reject(new Error("not found"))
    Object.assign(found, patch, { modified_at: new Date().toISOString() })
    save(store)
    return ok(found)
}

export const remove = <K extends keyof Store>(key: K, identifier: string) => {
    const found = (store[key] as any[]).find(x => x.uuid === identifier)
    if (!found) return Promise.reject(new Error("not found"))
    found.is_deleted = true
    save(store)
    return ok(undefined as any)
}

export const logsFor = (identifier: string) => {
    const all = [...store.services, ...store.jobs, ...store.deployments, ...store.cronjobs]
    const record = all.find(x => x.uuid === identifier)
    const model = record ? record.name.split("--")[2] || "model" : "model"
    const lines = [
        `INFO genius core: starting, version 0.9.4.post1`,
        `INFO genius ${model}: loading model from hub cache`,
        `INFO genius ${model}: loaded in ${(2 + Math.random() * 6).toFixed(1)}s, VRAM ${(6 + Math.random() * 20).toFixed(1)} GB`,
        `INFO genius ${model}: uvicorn on 0.0.0.0:8080`,
        ...Array.from({ length: 24 }, (_, i) => `INFO genius ${model}: [${new Date(Date.now() - (24 - i) * 47000).toISOString()}] 200 ${(20 + Math.random() * 900).toFixed(0)}ms tokens_in=${Math.floor(Math.random() * 400)} tokens_out=${Math.floor(Math.random() * 200)}`),
    ]
    return ok(lines.join("\n"))
}

export { STORAGE_KEY }
