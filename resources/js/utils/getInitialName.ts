export const getInitialName = (name: string | null) => {
    if(!name && name?.trim() == "") return "?";
    return name?.trim().charAt(0).toUpperCase();
}
