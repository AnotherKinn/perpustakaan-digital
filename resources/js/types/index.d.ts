export interface User {
    id: number;
    nama: string;
    username: string;
    email: string;
    email_verified_at?: string;
    role : "siswa" | "petugas" | "admin" | "unknown"
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
};
