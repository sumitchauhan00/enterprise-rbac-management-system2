import fs from "fs";
import path from "path";
import { LANGUAGE } from "../enums/language.enum.js";
// ==========================================
// TRANSLATIONS STORAGE
// ==========================================
const translations = {
    [LANGUAGE.EN]: {},
    [LANGUAGE.HI]: {},
    [LANGUAGE.GU]: {}
};
// ==========================================
// LOAD SINGLE TRANSLATION FILE
// ==========================================
const loadTranslation = (language) => {
    const filePath = path.join(process.cwd(), "src", "locales", language, "translation.json");
    // ------------------------------------------
    // FILE NOT FOUND
    // ------------------------------------------
    if (!fs.existsSync(filePath)) {
        return {};
    }
    // ------------------------------------------
    // READ FILE
    // ------------------------------------------
    const fileData = fs.readFileSync(filePath, "utf-8");
    // ------------------------------------------
    // PARSE JSON
    // ------------------------------------------
    return JSON.parse(fileData);
};
// ==========================================
// LOAD ALL TRANSLATIONS
// ==========================================
export const loadTranslations = () => {
    translations[LANGUAGE.EN] =
        loadTranslation(LANGUAGE.EN);
    translations[LANGUAGE.HI] =
        loadTranslation(LANGUAGE.HI);
    translations[LANGUAGE.GU] =
        loadTranslation(LANGUAGE.GU);
};
// ==========================================
// GET TRANSLATIONS
// ==========================================
export const getTranslations = (language) => {
    return (translations[language] ||
        translations[LANGUAGE.EN]);
};
// ==========================================
// TRANSLATE
// ==========================================
export const translate = (key, language) => {
    // ==========================================
    // GET REQUESTED LANGUAGE
    // ==========================================
    const translationsData = getTranslations(language);
    // ==========================================
    // SPLIT KEY
    // ==========================================
    const keys = key.split(".");
    // ==========================================
    // FIND TRANSLATION
    // ==========================================
    let value = translationsData;
    for (const currentKey of keys) {
        value =
            value?.[currentKey];
    }
    // ==========================================
    // TRANSLATION FOUND
    // ==========================================
    if (typeof value === "string") {
        return value;
    }
    // ==========================================
    // FALLBACK TO ENGLISH
    // ==========================================
    let englishValue = getTranslations(LANGUAGE.EN);
    for (const currentKey of keys) {
        englishValue =
            englishValue?.[currentKey];
    }
    // ==========================================
    // ENGLISH TRANSLATION FOUND
    // ==========================================
    if (typeof englishValue === "string") {
        return englishValue;
    }
    // ==========================================
    // TRANSLATION NOT FOUND
    // ==========================================
    return key;
};
// ==========================================
// GET MESSAGE FOR REQUEST
// ==========================================
export const getMessage = (key, req) => {
    const data = getTranslations(req.language);
    const result = translate(key, req.language);
    return result;
};
