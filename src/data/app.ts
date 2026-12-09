import { AxiosResponse } from "axios"
import { store, ok, create, update, remove } from "./store"

interface App {
    uuid: string
    created_at: string
    modified_at: string
    name: string
    description: string
    secret_key: string
    last_used: string
    is_active: boolean
    owner: string
}

interface AppDelete {
    secret_key: string
}


// Demo data: the managed backend is gone, these operate on a local seeded store.

async function getApp(): Promise<AxiosResponse<App[]>> {
    return ok(store.apps.filter(a => a.is_active !== null))
}

async function createApp(appData: App): Promise<AxiosResponse<App>> {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789"
    const record: App = {
        ...appData,
        uuid: crypto.randomUUID(),
        created_at: new Date().toISOString(),
        modified_at: new Date().toISOString(),
        secret_key: "grsk_" + Array.from({ length: 40 }, () => chars[Math.floor(Math.random() * chars.length)]).join(""),
        last_used: new Date().toISOString(),
    }
    store.apps.unshift(record)
    return ok(record)
}

async function updateApp(appData: AppDelete): Promise<AxiosResponse<App>> {
    const found = store.apps.find(a => a.secret_key === appData.secret_key)
    if (!found) return Promise.reject(new Error("not found"))
    Object.assign(found, { modified_at: new Date().toISOString() })
    return ok(found)
}

async function deleteApp(appData: AppDelete): Promise<AxiosResponse<void>> {
    const i = store.apps.findIndex(a => a.secret_key === appData.secret_key)
    if (i === -1) return Promise.reject(new Error("not found"))
    store.apps.splice(i, 1)
    return ok(undefined as any)
}

export { getApp, createApp, updateApp, deleteApp }
export type { App, AppDelete }
