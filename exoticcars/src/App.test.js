import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

test("renders the Exotic Cars brand", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: "ExoticCars" })).toBeInTheDocument();
});

test("filters the fleet and carries the selected sedan into booking", () => {
  render(<App />);

  fireEvent.click(screen.getByRole("button", { name: "Sedans" }));
  expect(screen.getByRole("heading", { name: "Hyundai Elantra" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Toyota Corolla" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Cadillac Escalade" })).not.toBeInTheDocument();

  fireEvent.click(screen.getAllByRole("link", { name: /book this car/i })[0]);
  expect(screen.getByLabelText(/preferred car model/i)).toHaveValue("hyundai-elantra");
});

test("shows locally served fleet photos with source and license credits", () => {
  window.history.replaceState(null, "", "/");
  render(<App />);

  const carImages = document.querySelectorAll(".vehicle-image");
  expect(carImages).toHaveLength(15);
  carImages.forEach((image) => {
    expect(image.getAttribute("src")).toMatch(/^\/images\/cars\/.+\.jpg$/);
  });
  expect(screen.getAllByText(/cropped\/resized/)).toHaveLength(15);
  expect(document.querySelectorAll(".vehicle-photo-credit a")).toHaveLength(30);
});

test("booking confirmation offers the owner WhatsApp fallback", async () => {
  const originalFetch = global.fetch;
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({
      booking: { id: "BK-QA", preferredCar: "Hyundai Elantra" },
      whatsappNotification: {
        sent: false,
        error: "Automatic WhatsApp is not configured on the server.",
      },
      whatsappUrl: "https://wa.me/923064436766?text=QA%20booking",
    }),
  });
  window.history.replaceState(null, "", "/register?car=hyundai-elantra");

  try {
    render(<App />);
    fireEvent.change(screen.getByLabelText("Full Name:"), { target: { value: "QA Test Customer" } });
    fireEvent.change(screen.getByLabelText("Email Address:"), { target: { value: "customer@example.com" } });
    fireEvent.change(screen.getByLabelText("Phone Number:"), { target: { value: "03000000000" } });
    fireEvent.change(screen.getByLabelText("Driver's License Number:"), { target: { value: "QA-TEST-1" } });
    fireEvent.change(screen.getByLabelText("Pickup Date:"), { target: { value: "2027-01-15" } });
    fireEvent.change(screen.getByLabelText("Return Date:"), { target: { value: "2027-01-16" } });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: "Register" }));

    expect(await screen.findByText("Thank you, QA Test Customer! Your booking has been saved for owner Naveen Haider.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Send booking details.*03064436766/i })).toHaveAttribute(
      "href",
      "https://wa.me/923064436766?text=QA%20booking"
    );
  } finally {
    global.fetch = originalFetch;
  }
});

test("contact form offers the owner WhatsApp fallback after saving", async () => {
  const originalFetch = global.fetch;
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({
      whatsappNotification: {
        sent: false,
        error: "Automatic WhatsApp is not configured on the server.",
      },
      whatsappUrl: "https://wa.me/923064436766?text=New%20contact",
    }),
  });
  window.history.replaceState(null, "", "/contact");

  try {
    render(<App />);
    fireEvent.change(screen.getByLabelText("Name:"), { target: { value: "Test Customer" } });
    fireEvent.change(screen.getByLabelText("Email:"), { target: { value: "customer@example.com" } });
    fireEvent.change(screen.getByLabelText("Subject:"), { target: { value: "Test enquiry" } });
    fireEvent.change(screen.getByLabelText("Message:"), { target: { value: "Test only" } });
    fireEvent.click(screen.getByRole("button", { name: "Send Message" }));

    expect(await screen.findByText("Your message has been saved for Naveen Haider.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Send this message to Naveen on WhatsApp \(03064436766\)/i })).toHaveAttribute(
      "href",
      "https://wa.me/923064436766?text=New%20contact"
    );
  } finally {
    global.fetch = originalFetch;
  }
});

test("footer rental conditions link opens its information page", () => {
  render(<App />);
  fireEvent.click(screen.getAllByRole("link", { name: "Rental Conditions" })[0]);
  expect(screen.getByRole("heading", { name: "Rental conditions" })).toBeInTheDocument();
});
