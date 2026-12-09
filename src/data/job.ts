import { AxiosResponse } from "axios"
import { store, ok, list, create, read, update, remove, logsFor } from "./store"

interface Job {
    uuid: string
    is_deleted: boolean
    created_at: string
    modified_at: string
    name: string
    status: string
    labels: object
    annotations: object
    namespace: string
    pods: object
    task: string
}

interface JobCreate {
    task: object // Detailed structure as per TaskConfig definition in Swagger
}

interface JobIdentifier {
    identifier: string
    cloud: string
}


// Demo data: the managed backend is gone, these operate on a local seeded store.

async function listJobs(): Promise<AxiosResponse<Job[]> | null> {
    return list("jobs")
}

async function createJob(data: JobCreate): Promise<AxiosResponse<Job> | null> {
    return create("jobs", data.task)
}

async function readJob(identifier: string, cloud: string): Promise<AxiosResponse<Job> | null> {
    return read("jobs", identifier)
}

async function updateJob(identifier: string, data: JobIdentifier): Promise<AxiosResponse<Job> | null> {
    return update("jobs", identifier, data)
}

async function deleteJob(data: JobIdentifier): Promise<AxiosResponse<void> | null> {
    return remove("jobs", data.identifier)
}

async function getJobLogs(identifier: string, cloud: string): Promise<AxiosResponse<string> | null> {
    return logsFor(identifier)
}

export { listJobs, createJob, readJob, updateJob, deleteJob, getJobLogs }
export type { Job, JobCreate, JobIdentifier }
