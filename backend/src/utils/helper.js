export const capitalize = (text) => {
    return text.charAt(0).toUpperCase() + text.slice(1);
};
export const slugify = (text) => {
    return text
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-");
};
