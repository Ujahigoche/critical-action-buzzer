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

export const sysaid_ticket_log_options = [
  { label: "48 Hours",      value: "Hours48" },
  { label: "72 Hours",      value: "Hours72" },
  { label: "96 Hours",      value: "Hours96" },
  { label: "120 Hours",     value: "Hours120" },
] as const;
// helper types for Zod
export type CategoryValue = typeof CategoryOptions[number]["value"];
export type ImpactValue   = typeof ImpactOptions  [number]["value"];
export type sysaid_ticket_log   = typeof sysaid_ticket_log_options  [number]["value"];


// extract the literal tuple of values for z.enum()
const categoryValues = CategoryOptions.map((o) => o.value) as CategoryValue[];
const impactValues   = ImpactOptions  .map((o) => o.value) as ImpactValue[];
const sysaid_ticket_log_values   = sysaid_ticket_log_options.map((o) => o.value) as sysaid_ticket_log[];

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

    sysaid_ticket: z
      .string()
      .min(7, "Sys Aid ticket ID must be at least 7 digits")
      .regex(/^\d+$/, "Must contain only numbers"),

    // Added current_resolver field
      assigned_sysaid_resolver: z
        .string()
        .min(2, "Current resolver must be at least 2 characters")
        .max(100, "Current resolver cannot exceed 100 characters"),
      sysaid_ticket_log_duration: z.enum(sysaid_ticket_log_values, {
        error: "Please select a valid SysAid Ticket Log Duration",
      }),
    })

    // sysaid_ticket_log_duration: z.enum(sysaid_ticket_log_options, {
    //     error: "Please select a valid Impact Level",
    //   }),