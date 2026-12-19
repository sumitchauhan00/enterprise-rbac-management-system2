import nodemailer from "nodemailer";
// console.log("EMAIL_USER:", process.env.EMAIL_USER);
// console.log("EMAIL_PASS Length:", process.env.EMAIL_PASS?.length);
const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});
transporter.verify((err, success) => {
    if (err) {
        console.error("VERIFY ERROR:", err);
    }
    else {
        // console.log("SMTP READY");
    }
});
export default transporter;
