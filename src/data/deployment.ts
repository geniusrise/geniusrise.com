import { AxiosResponse } from "axios"
import { store, ok, list, create, read, update, remove, logsFor } from "./store"

interface Deployment {
    uuid: string
    is_deleted: boolean
    created_at: string
    modified_at: string
    name: string
    status: string
    replicas: number
    labels: object
    annotations: object
    namespace: string
    pods: object
    task: string
}

interface DeploymentCreate {
    task: object // Detailed structure as per TaskConfig definition in Swagger
}

interface DeploymentUpdate {
    replicas: number
    cloud: string
}

interface DeploymentIdentifier {
    identifier: string
    cloud: string
}


// Demo data: the managed backend is gone, these operate on a local seeded store.

async function listDeployments(): Promise<AxiosResponse<Deployment[]> | null> {
    return list("deployments")
}

async function createDeployment(data: DeploymentCreate): Promise<AxiosResponse<Deployment> | null> {
    return create("deployments", data.task)
}

async function readDeployment(identifier: string, cloud: string): Promise<AxiosResponse<Deployment> | null> {
    return read("deployments", identifier)
}

async function updateDeployment(identifier: string, data: DeploymentUpdate): Promise<AxiosResponse<Deployment> | null> {
    return update("deployments", identifier, data)
}

async function deleteDeployment(data: DeploymentIdentifier): Promise<AxiosResponse<void> | null> {
    return remove("deployments", data.identifier)
}

async function getDeploymentLogs(identifier: string, cloud: string): Promise<AxiosResponse<string> | null> {
    return logsFor(identifier)
}

export { listDeployments, createDeployment, readDeployment, updateDeployment, deleteDeployment, getDeploymentLogs }
export type { Deployment, DeploymentCreate, DeploymentUpdate, DeploymentIdentifier }
