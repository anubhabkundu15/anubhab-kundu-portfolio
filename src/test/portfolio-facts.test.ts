import { describe, expect, it } from "vitest";
import { contact, education, experience } from "@/lib/portfolio";
import { socialLinks, whatsappDisplay } from "@/components/portfolio/social";

describe("Portfolio qualifications and experience", () => {
  it("keeps the MBA qualification expected for 2026–2028", () => {
    const mba = education.find((item) => item.title === "Master of Business Administration");
    expect(mba?.date).toBe("2026 — 2028 · Expected");
    expect(mba?.place).toBe("Lovely Professional University");
  });
  it("keeps the agriculture degree completed in 2026", () => {
    expect(education.find((item) => item.title === "B.Sc. (Hons.) Agriculture")?.date).toBe(
      "Completed 2026",
    );
  });
  it("keeps school completion dates accurate", () => {
    expect(education.find((item) => item.title === "Class XII")?.date).toBe("2022");
    expect(education.find((item) => item.title === "Class X")?.date).toBe("2020");
  });
  it("preserves the three stated internship and live-project durations", () => {
    expect(experience.find((item) => item.place === "Hiralal Tea Estate")?.date).toBe(
      "3-week internship",
    );
    expect(experience.find((item) => item.place === "Fulbari Village")?.date).toBe(
      "8-week live project",
    );
    expect(experience.find((item) => item.place.includes("Krishi Vigyan Kendra"))?.date).toBe(
      "5-week live project",
    );
  });
  it("publishes the email address the owner gave for recruiter contact", () => {
    expect(contact.email).toBe("anubhabkundu47@gmail.com");
  });
  it("publishes the LinkedIn profile the owner gave", () => {
    expect(contact.linkedin).toBe("https://www.linkedin.com/in/anubhab-kundu-ak47/");
  });
  it("publishes the Instagram profile the owner gave", () => {
    expect(contact.instagram).toBe("https://www.instagram.com/_a.kundu/");
  });
  it("publishes the WhatsApp number the owner gave", () => {
    expect(contact.whatsapp).toBe("https://wa.me/917432029715");
  });
  it("formats the WhatsApp number for display", () => {
    expect(whatsappDisplay("https://wa.me/917432029715")).toBe("+91 74320 29715");
  });
  it("shows only the social profiles the owner supplied, each as an https link", () => {
    const supplied = [contact.linkedin, contact.instagram, contact.whatsapp].filter(
      (value): value is string => typeof value === "string" && value.length > 0,
    );
    expect(socialLinks.map((social) => social.href)).toEqual(supplied);
    for (const social of socialLinks) {
      expect(social.href.startsWith("https://")).toBe(true);
    }
  });
});
