import { Logger } from "aws-amplify"
import { getMockUser } from "../../mockAuth"
import { createUser, getUser } from "../user"

// Demo mode: the signed-in user comes from the mock sign-in (src/mockAuth.tsx), not Cognito.

const hydrate = async (username: string, attributes: Record<string, string>) => {
    try {
        globalThis.backendUser = (await getUser(username)).data
    } catch (error) {
        try {
            globalThis.backendUser = (
                await createUser({
                    is_superuser: false,
                    username,
                    first_name: attributes.given_name,
                    last_name: attributes.family_name,
                    frontend_config: {},
                    is_active: true,
                    email: attributes.email,
                    is_staff: false,
                    groups: [],
                    user_permissions: [],
                })
            ).data
        } catch (error) {}
    }
}

const start = async () => {
    const user = getMockUser()
    if (!user) return
    // @ts-ignore
    globalThis.user = user
    await hydrate(user.username, user.attributes)
}

const logger = new Logger("Logger", "INFO")
const listener = async (data: any) => {
    logger.info("auth event", data.payload.event)
}

export { listener, start }
