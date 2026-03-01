import nodemailer from "nodemailer";
import { envVers } from "../config/env";
import AppError from "../errorHelers/AppError";
import status from "http-status";
import path from "path";
import ejs from "ejs";

const transporter = nodemailer.createTransport({
  host: envVers.EMAIL_SENDER.SMTP_HOST,
  secure: true,
  auth: {
    pass: envVers.EMAIL_SENDER.SMTP_PASS,
    user: envVers.EMAIL_SENDER.SMTP_USER,
  },
  port: Number(envVers.EMAIL_SENDER.SMTP_PORT),
});

interface ISendEmail {
  to: string;
  subject: string;
  templateName: string;
  templateData: Record<string, any>;
  attechment?: {
    fileName: string;
    content: Buffer | string;
    contentType: string;
  }[];
}

export const sendEmail = async ({
  to,
  subject,
  templateData,
  templateName,
  attechment,
}: ISendEmail) => {
  try {
    //   tamplate path
    const tampletePath = path.resolve(
      process.cwd(),
      `src/app/tampletes/${templateName}.ejs`,
    );

    const html = await ejs.renderFile(tampletePath, templateData);

    const info = await transporter.sendMail({
      to,
      subject,
      html,
      attachments:
        attechment?.map((item) => ({
          filename: item.fileName,
          content: item.content,
          contentType: item.contentType,
        })) || [],
    });

    console.log("Email sent: " + info.response);
  } catch (error: any) {
    console.log("Email sender Error:", error.message);
    throw new AppError(status.INTERNAL_SERVER_ERROR, error.message);
  }
};
