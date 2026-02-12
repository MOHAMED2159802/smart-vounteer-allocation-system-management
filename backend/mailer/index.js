const nodemailer = require("nodemailer");

const mailer = async (
  receiver,
  title,
  description,
  date,
  startTime,
  endTime,
  phoneNumber,
  organizationName
) => {
  const sender = nodemailer.createTransport({
    service: "gmail",
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: "nandhakumarbm7@gmail.com",
      pass: "zkgwlgsfjyuxeytj",
    },
  });

  const composeMail = {
    from: "nandhakumarbm7@gmail.com",
    to: "22IT026@nandhaengg.org",
    subject: `Event Notification: ${title}`,
    text: `Hello,

        You have an upcoming event:

        Title: ${title}
        Description: ${description}
        Date: ${date}
        Start Time: ${startTime}
        End Time: ${endTime}
        Contact Phone: ${phoneNumber}

        Please be prepared and contact us if you have any questions.

        Best regards,
            ${organizationName} `,
  };

  try {
    const info = await sender.sendMail(composeMail);
    console.log("Mail sent successfully:", info.response);
  } catch (error) {
    console.error("Error sending mail:", error);
  }
};

module.exports = mailer;
