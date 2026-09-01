export const formatCategoryName = (name) => {
    if (typeof name !== "string") return name;
    return name
        .replace(/-/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());
};