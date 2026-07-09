export type UserType = {
    id: number
    username: string
    password: string
    email: string
}

export type UserTypeWithoutId = Omit<UserType, "id">

export type UserTypeWithoutPassword = Omit<UserType, "password">

export type UserTypeWithoutIdPassword = Omit<UserType, "id" | 'password'>


export type UserResType = {
    user: UserType,
    accessToken: string
    refreshToken: string
}