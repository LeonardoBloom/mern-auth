import bcrypt, { compare } from 'bcrypt'


export const hashPassword = async (password: string) => {
    const salt = await bcrypt.genSalt(12);
    const hash = await bcrypt.hash(password, salt);
    return hash
}

export const comparePassword = (password: any, hashed: any) => {
    return bcrypt.compare(password, hashed)
}

