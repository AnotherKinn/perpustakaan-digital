export const getDashboardRoute = (role: string) => {
    switch(role) {
        case "admin":
            return "dashboard.admin";
        case "petugas":
            return "dashboard.petugas";
        case "siswa":
            return "dashboard.siswa";
        default:
            return "landing-page";
    }
}
