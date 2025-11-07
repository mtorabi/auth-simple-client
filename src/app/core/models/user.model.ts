export interface User {
    id: number,
    firstName: string,
    lastName: string,
    role: string,
    createdAt: string,
    updatedAt: string,
    credential: {
        email: string
    }
}