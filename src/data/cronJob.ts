import { AxiosResponse } from "axios"
import { store, ok, list, create, read, update, remove, logsFor } from "./store"

interface CronJob {
    uuid: string
    is_deleted: boolean
    created_at: string
    modified_at: string
    name: string
    schedule: string
    status: string
    labels: object
    annotations: object
    namespace: string
    pods: object
    task: string
}

interface CronJobCreate {
    task: object // Detailed structure as per TaskConfig definition in Swagger
}

interface CronJobIdentifier {
    identifier: string
    cloud: string
}


// Demo data: the managed backend is gone, these operate on a local seeded store.

async function listCronJobs(): Promise<AxiosResponse<CronJob[]> | null> {
    return list("cronjobs")
}

async function createCronJob(data: CronJobCreate): Promise<AxiosResponse<CronJob> | null> {
    return create("cronjobs", data.task)
}

async function readCronJob(identifier: string, cloud: string): Promise<AxiosResponse<CronJob> | null> {
    return read("cronjobs", identifier)
}

async function updateCronJob(identifier: string, data: CronJobIdentifier): Promise<AxiosResponse<CronJob> | null> {
    return update("cronjobs", identifier, data)
}

async function deleteCronJob(data: CronJobIdentifier): Promise<AxiosResponse<void> | null> {
    return remove("cronjobs", data.identifier)
}

async function getCronJobLogs(identifier: string, cloud: string): Promise<AxiosResponse<string> | null> {
    return logsFor(identifier)
}

export { listCronJobs, createCronJob, readCronJob, updateCronJob, deleteCronJob, getCronJobLogs }
export type { CronJob, CronJobCreate, CronJobIdentifier }
