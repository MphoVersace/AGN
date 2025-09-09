// netlify/functions/contact.js
exports.handler = async function (event, context) {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: "Method Not Allowed" }),
    };
  }

  try {
    const data = JSON.parse(event.body);

    const { name, email, message } = data;

    if (!name || !email || !message) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Missing required fields" }),
      };
    }

    // Here you can add your email sending logic, e.g., using SendGrid, Nodemailer, etc.
    // For demo, we just log the data:
    console.log("Contact form submission:", { name, email, message });

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Message received successfully" }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Server error", error: error.message }),
    };
  }
};
