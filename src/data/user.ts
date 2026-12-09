import { AxiosResponse } from "axios"
import { ok } from "./store"

interface User {
    // uuid: string;
    // password: string;
    // last_login: string | null;
    // created_at: string | null;
    // modified_at: string| null;
    is_superuser: boolean
    username: string
    first_name: string | null
    last_name: string | null
    frontend_config: object
    is_active: boolean
    email: string
    is_staff: boolean
    groups: number[]
    user_permissions: number[]
}

interface UserDelete {
    username: string
}


// Demo data: the managed backend is gone, the user is the mock sign-in.

const KEY = "geniusrise.demo.user"

const load = (): User | null => {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as User) : null
}

const persist = (user: User) => localStorage.setItem(KEY, JSON.stringify(user))

async function getUser(username: string): Promise<AxiosResponse<User>> {
    const found = load()
    return ok(found && found.username === username ? found : {
        is_superuser: false,
        username,
        first_name: username,
        last_name: "",
        frontend_config: { theme: 2 },
        is_active: true,
        email: `${username}@geniusrise.com`,
        is_staff: false,
        groups: [],
        user_permissions: [],
    })
}

async function createUser(userData: User): Promise<AxiosResponse<User>> {
    persist(userData)
    return ok(userData)
}

async function updateUser(username: string, userData: User): Promise<AxiosResponse<User>> {
    const found = load()
    const next = { ...(found ?? {} as User), ...userData, username }
    persist(next)
    return ok(next)
}

async function deleteUser(userData: UserDelete): Promise<AxiosResponse<void>> {
    localStorage.removeItem(KEY)
    return ok(undefined as any)
}

export { getUser, createUser, updateUser, deleteUser }
export type { User, UserDelete }
