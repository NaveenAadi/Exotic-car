require("dotenv").config();

const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const cars = require("./src/data/cars.json");

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_FILE = path.join(__dirname, "server", "data", "submissions.json");
const OWNER_WHATSAPP = "923064436766";

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:3000" }));
app.use(express.json({ limit: "100kb" }));

function readData() {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ registrations: [], contacts: [], bookings: [] }, null, 2));
  }
  const contents = fs.readFileSync(DATA_FILE, "utf8").replace(/^\uFEFF/, "");
  return JSON.parse(contents);
}

function writeData(data) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

function cleanText(value, maxLength = 500) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function createWhatsAppUrl(message) {
  return `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

async function notifyOwnerOnWhatsApp(message) {
  const { WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_ACCESS_TOKEN, WHATSAPP_API_VERSION } = process.env;
  if (!WHATSAPP_PHONE_NUMBER_ID || !WHATSAPP_ACCESS_TOKEN || !WHATSAPP_API_VERSION) {
    return { sent: false, error: "Automatic WhatsApp is not configured on the server." };
  }

  if (!/^v\d+\.\d+$/.test(WHATSAPP_API_VERSION) || !/^\d+$/.test(WHATSAPP_PHONE_NUMBER_ID)) {
    return { sent: false, error: "WhatsApp API settings are invalid." };
  }

  try {
    const response = await fetch(
      `https://graph.facebook.com/${WHATSAPP_API_VERSION}/${WHATSAPP_PHONE_NUMBER_ID}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${WHATSAPP_ACCESS_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          recipient_type: "individual",
          to: OWNER_WHATSAPP,
          type: "text",
          text: { preview_url: false, body: message },
        }),
        signal: AbortSignal.timeout(10000),
      }
    );
    const result = await response.json();

    if (!response.ok) {
      const error = result.error && result.error.message
        ? result.error.message
        : `WhatsApp API returned HTTP ${response.status}.`;
      console.error("WhatsApp notification failed:", error);
      return { sent: false, error };
    }

    return { sent: true };
  } catch (error) {
    console.error("WhatsApp notification failed:", error.message);
    return { sent: false, error: "Could not reach the WhatsApp API." };
  }
}

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "ExoticCars API" });
});

app.get("/api/cars", (_req, res) => {
  res.json(cars);
});

app.post("/api/register", async (req, res) => {
  const registration = {
    id: `REG-${Date.now()}`,
    fullName: cleanText(req.body.fullName, 100),
    email: cleanText(req.body.email, 150).toLowerCase(),
    phone: cleanText(req.body.phone, 30),
    licenseNumber: cleanText(req.body.licenseNumber, 50),
    preferredCar: cleanText(req.body.preferredCar, 30),
    pickupDate: cleanText(req.body.pickupDate, 10),
    returnDate: cleanText(req.body.returnDate, 10),
    shareViaWhatsApp: req.body.shareViaWhatsApp === true,
    createdAt: new Date().toISOString(),
  };

  const selectedCar = cars.find((car) => car.id === registration.preferredCar);
  if (!registration.fullName || !validateEmail(registration.email) || !registration.phone ||
      !registration.licenseNumber || !registration.preferredCar ||
      !selectedCar || !registration.pickupDate || !registration.returnDate ||
      !registration.shareViaWhatsApp) {
    return res.status(400).json({ error: "Please complete every registration field." });
  }

  const validDate = (date) => {
    const parsedDate = new Date(`${date}T00:00:00Z`);
    return /^\d{4}-\d{2}-\d{2}$/.test(date) &&
      !Number.isNaN(parsedDate.getTime()) &&
      parsedDate.toISOString().slice(0, 10) === date;
  };
  if (!validDate(registration.pickupDate) || !validDate(registration.returnDate) ||
      registration.returnDate < registration.pickupDate) {
    return res.status(400).json({ error: "Enter valid dates, with the return date on or after pickup." });
  }

  const booking = {
    id: `BK-${Date.now()}`,
    registrationId: registration.id,
    preferredCar: selectedCar.name,
    pickupDate: registration.pickupDate,
    returnDate: registration.returnDate,
    status: "pending",
    createdAt: registration.createdAt,
  };
  const data = readData();
  data.registrations.push(registration);
  data.bookings.push(booking);
  writeData(data);

  const message = [
    "New ExoticCars booking request",
    `Booking: ${booking.id}`,
    `Customer: ${registration.fullName}`,
    `Phone: ${registration.phone}`,
    `Email: ${registration.email}`,
    `Car: ${selectedCar.name}`,
    `Pickup: ${registration.pickupDate}`,
    `Return: ${registration.returnDate}`,
  ].join("\n");
  const whatsappUrl = createWhatsAppUrl(message);
  const whatsappNotification = await notifyOwnerOnWhatsApp(message);

  res.status(201).json({
    message: "Booking saved successfully.",
    booking,
    whatsappNotification,
    whatsappUrl,
  });
});

app.post("/api/contact", async (req, res) => {
  const contact = {
    id: `MSG-${Date.now()}`,
    name: cleanText(req.body.name, 100),
    email: cleanText(req.body.email, 150).toLowerCase(),
    subject: cleanText(req.body.subject, 150),
    message: cleanText(req.body.message, 2000),
    createdAt: new Date().toISOString(),
  };

  if (!contact.name || !validateEmail(contact.email) || !contact.subject || !contact.message) {
    return res.status(400).json({ error: "Please complete every contact field." });
  }

  const data = readData();
  data.contacts.push(contact);
  writeData(data);

  const message = [
    "New ExoticCars contact message",
    `Customer: ${contact.name}`,
    `Email: ${contact.email}`,
    `Subject: ${contact.subject}`,
    `Message: ${contact.message}`,
  ].join("\n");
  const whatsappNotification = await notifyOwnerOnWhatsApp(message);

  res.status(201).json({
    message: "Message saved successfully.",
    contact,
    whatsappNotification,
    whatsappUrl: createWhatsAppUrl(message),
  });
});

const buildDirectory = path.join(__dirname, "build");
if (fs.existsSync(buildDirectory)) {
  app.use(express.static(buildDirectory));
  app.use((req, res, next) => {
    if (req.method === "GET" && !req.path.startsWith("/api/")) {
      return res.sendFile(path.join(buildDirectory, "index.html"));
    }
    next();
  });
}

app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.path}` });
});

app.listen(PORT, () => {
  console.log(`ExoticCars backend listening on http://localhost:${PORT}`);
});
