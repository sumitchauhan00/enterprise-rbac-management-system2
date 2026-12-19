import { LANGUAGE } from "../enums/language.enum.js";
const languageMiddleware = (req, res, next) => {
    const language = req.headers["accept-language"]
        ?.split(",")[0]
        ?.split("-")[0]
        ?.trim()
        ?.toLowerCase();
    console.log("HEADER:", req.headers["accept-language"]);
    console.log("DETECTED LANGUAGE:", language);
    if (language === LANGUAGE.EN ||
        language === LANGUAGE.HI ||
        language === LANGUAGE.GU) {
        req.language = language;
    }
    else {
        req.language = LANGUAGE.EN;
    }
    console.log("FINAL LANGUAGE:", req.language);
    next();
};
export default languageMiddleware;
