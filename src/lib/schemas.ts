import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .email("Please enter a valid email")
    .transform((email) => email.toLowerCase()) // Convert to lowercase
    .pipe(
      z.string().endsWith("@ecobank.com", {
        message: "Email must be an @ecobank.com address",
      })
    ),
  password: z.string().min(1, "Password is required"),
});

export const Categories = [
  "ACCOUNT OPENING",
  "RM MIS UPDATE / SYSAID",
  "NIP INFLOWS - ACCOUNT NOT DISPLAYING ON OTHER BANK APP",
  "ACCOUNT REACTIVATION",
  "DIGITAL ONBOARDING",
  "TRANSACTION FAILURES",
  "TRANSACTION PROCESSING",
  "CARD ISSUANCE",
  "NEW DEVICE ONBOARDING",
  "PHONE NUMBER CHANGE/DEACTIVATION",
] as const;

export const Impact = [
  "Affects the whole group",
  "Affects the entire affiliate",
  "Affects the whole Branch/Office",
  "Affects only me",
] as const;

export const Urgency = ["Low", "Medium", "High", "Critical"] as const;

export const panicSchema = z
  .object({
    // Category now includes all services from your CSV
    category: z.enum(Categories, {
      error: "Please select a valid Category",
    }),

    accountNumber: z
      .string()
      .min(10, "Account number must be 10 digits")
      .max(10, "Account number must be 10 digits")
      .regex(/^\d+$/, "Must contain only numbers"),

    description: z
      .string()
      .min(10, "Description must be at least 10 characters")
      .max(500, "Description cannot exceed 500 characters"),

    impact: z.enum(Impact, {
      error: "Please select a valid Impact Level",
    }),

    urgency: z.enum(Urgency, {
      error: "Please select a valid Urgency",
    }),

    sysAidTicket: z
      .string()
      .min(7, "Sys Aid ticket ID must be at least 7 digits")
      .regex(/^\d+$/, "Must contain only numbers"),
  })
  .refine(
    (data) => {
      // Custom validation: Critical issues must have detailed descriptions
      if (data.urgency === "Critical" && data.description.length < 30) {
        return false;
      }
      return true;
    },
    {
      message: "Critical issues require at least 30 characters description",
      path: ["description"],
    }
  )
  // 2. High urgency with low impact doesn't make sense
  .refine(
    (data) => {
      if (data.urgency === "High" && data.impact === "Affects only me") {
        return false;
      }
      return true;
    },
    {
      message:
        "High urgency issues should typically affect more than just one person",
      path: ["urgency"],
    }
  );
