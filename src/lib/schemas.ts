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

// export const Categories = [
//   "ACCOUNT OPENING",
//   "RM MIS UPDATE / SYSAID",
//   "NIP INFLOWS - ACCOUNT NOT DISPLAYING ON OTHER BANK APP",
//   "ACCOUNT REACTIVATION",
//   "DIGITAL ONBOARDING",
//   "TRANSACTION FAILURES",
//   "TRANSACTION PROCESSING",
//   "CARD ISSUANCE",
//   "NEW DEVICE ONBOARDING",
//   "PHONE NUMBER CHANGE/DEACTIVATION",
// ] as const;

// export const Impact = [
//   "Affects the whole group",
//   "Affects the entire affiliate",
//   "Affects the whole Branch/Office",
//   "Affects only me",
// ] as const;

// export const Urgency = ["Low", "Medium", "High", "Critical"] as const;

export const CategoryOptions = [
  { label: "Account Opening",                   value: "AccountOpening" },
  { label: "Account Reactivation",              value: "AccountReactivation" },
  { label: "Digital Onboarding",                value: "DigitalOnboarding" },
  { label: "Transaction Failures",              value: "TransactionFailures" },
  { label: "Transaction Processing",            value: "TransactionProcessing" },
  { label: "Card Issuance",                     value: "CardIssuance" },
  { label: "New Device Onboarding",             value: "NewDeviceOnboarding" },
  { label: "Phone Number Change/Deactivation",  value: "PhoneNumberChangeOrDeactivation" },
  { label: "NIP Inflows – Account Not Displaying on Other Bank App",
    value: "NipInflowsAcctNotDisplayingOnOtherApp" },
  { label: "RM MIS Update / SysAid",            value: "RmMisUpdateOrSysaid" },
] as const;

export const ImpactOptions = [
  { label: "Affects the whole group",      value: "AffectsGroup" },
  { label: "Affects the entire affiliate",  value: "AffectsAffiliate" },
  { label: "Affects the whole Branch/Office", value: "AffectsBranchOffice" },
  { label: "Affects only me",               value: "AffectsMe" },
] as const;

export const UrgencyOptions = [
  { label: "Low",      value: "Low" },
  { label: "Medium",   value: "Medium" },
  { label: "High",     value: "High" },
  { label: "Critical", value: "Critical" },
] as const;

// helper types for Zod
export type CategoryValue = typeof CategoryOptions[number]["value"];
export type ImpactValue   = typeof ImpactOptions  [number]["value"];
export type UrgencyValue  = typeof UrgencyOptions [number]["value"];


// extract the literal tuple of values for z.enum()
const categoryValues = CategoryOptions.map((o) => o.value) as CategoryValue[];
const impactValues   = ImpactOptions  .map((o) => o.value) as ImpactValue[];
const urgencyValues  = UrgencyOptions .map((o) => o.value) as UrgencyValue[];

export const panicSchema = z
  .object({
    // Category now includes all services from your CSV
    category: z.enum(categoryValues, {
      error: "Please select a valid Category",
    }),

    account_number: z
      .string()
      .min(10, "Account number must be 10 digits")
      .max(10, "Account number must be 10 digits")
      .regex(/^\d+$/, "Must contain only numbers"),

    description: z
      .string()
      .min(10, "Description must be at least 10 characters")
      .max(500, "Description cannot exceed 500 characters"),

    impact: z.enum(impactValues, {
      error: "Please select a valid Impact Level",
    }),

    urgency: z.enum(urgencyValues, {
      error: "Please select a valid Urgency",
    }),

    sysaid_ticket: z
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
      if (data.urgency === "High" && data.impact === "AffectsMe") {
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

// export const panicSchema = z
//   .object({
//     // Category now includes all services from your CSV
//     category: z.enum(Categories, {
//       error: "Please select a valid Category",
//     }),

//     accountNumber: z
//       .string()
//       .min(10, "Account number must be 10 digits")
//       .max(10, "Account number must be 10 digits")
//       .regex(/^\d+$/, "Must contain only numbers"),

//     description: z
//       .string()
//       .min(10, "Description must be at least 10 characters")
//       .max(500, "Description cannot exceed 500 characters"),

//     impact: z.enum(Impact, {
//       error: "Please select a valid Impact Level",
//     }),

//     urgency: z.enum(Urgency, {
//       error: "Please select a valid Urgency",
//     }),

//     sysAidTicket: z
//       .string()
//       .min(7, "Sys Aid ticket ID must be at least 7 digits")
//       .regex(/^\d+$/, "Must contain only numbers"),
//   })
//   .refine(
//     (data) => {
//       // Custom validation: Critical issues must have detailed descriptions
//       if (data.urgency === "Critical" && data.description.length < 30) {
//         return false;
//       }
//       return true;
//     },
//     {
//       message: "Critical issues require at least 30 characters description",
//       path: ["description"],
//     }
//   )
//   // 2. High urgency with low impact doesn't make sense
//   .refine(
//     (data) => {
//       if (data.urgency === "High" && data.impact === "Affects only me") {
//         return false;
//       }
//       return true;
//     },
//     {
//       message:
//         "High urgency issues should typically affect more than just one person",
//       path: ["urgency"],
//     }
//   );
