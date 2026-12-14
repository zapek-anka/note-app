export default defineEventHandler(async (event) => {
    await clearUserSession(event);

    const storage = useStorage("data");

    const body = await readBody(event);
    const { email, password, name } = body;

    const existingUser = await storage.getItem(email);
    if (existingUser) {
        return createError({
            statusCode: 400,
            statusMessage: "User already exists",
        });
    }

    const user = {
        name,
        email,
        createdAt: new Date(),
    };

    await storage.setItem(email, {
        ...user,
        password: await hashPassword(password),
    });

    return await setUserSession(event, {
        user,
        loggedInAt: new Date(),
    });
});

