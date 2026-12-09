import { AxiosResponse } from "axios"
import { store, ok, list, create, read, update, remove, logsFor } from "./store"

interface Service {
    uuid: string
    is_deleted: boolean
    created_at: string
    modified_at: string
    name: string
    status: string
    cluster_ip: string
    ports: object
    replicas: number
    labels: object
    annotations: object
    namespace: string
    pods: object
    task: string
}

interface ServiceCreate {
    task: object // Detailed structure as per TaskConfig definition in Swagger
}

interface ServiceUpdate {
    replicas: number
    cloud: string
}

interface ServiceIdentifier {
    identifier: string
    cloud: string
}


// Demo data: the managed backend is gone, these operate on a local seeded store.

async function listServices(): Promise<AxiosResponse<Service[]> | null> {
    return list("services")
}

async function createService(data: ServiceCreate): Promise<AxiosResponse<Service> | null> {
    return create("services", data.task)
}

async function readService(identifier: string, cloud: string): Promise<AxiosResponse<Service> | null> {
    return read("services", identifier)
}

async function updateService(identifier: string, data: ServiceUpdate): Promise<AxiosResponse<Service> | null> {
    return update("services", identifier, data)
}

async function deleteService(data: ServiceIdentifier): Promise<AxiosResponse<void> | null> {
    return remove("services", data.identifier)
}

async function getServiceLogs(identifier: string, cloud: string): Promise<AxiosResponse<string> | null> {
    return logsFor(identifier)
}

async function getServiceMetrics(identifier: string): Promise<AxiosResponse<number> | null> {
    return ok(Math.floor(1200 + Math.random() * 800))
}

export { getServiceMetrics, listServices, createService, readService, updateService, deleteService, getServiceLogs }
export type { Service, ServiceCreate, ServiceUpdate, ServiceIdentifier }
