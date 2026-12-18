import { z } from "zod";

export const projectInquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(160),
  country: z.string().trim().min(2, "Please enter your country").max(80),
  phone: z
    .string()
    .trim()
    .max(30)
    .optional()
    .or(z.literal("")),
  required_service: z.string().trim().min(2, "Please select a required service").max(120),
  description: z
    .string()
    .trim()
    .min(20, "Please describe your project in at least 20 characters")
    .max(4000),
  budget_range: z.string().trim().min(2, "Please select a budget range").max(80),
  expected_timeline: z
    .string()
    .trim()
    .min(2, "Please select an expected timeline")
    .max(80),
  reference_links: z
    .string()
    .trim()
    .max(1000)
    .optional()
    .or(z.literal("")),
});

export const contactMessageSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(160),
  subject: z.string().trim().min(3, "Please enter a subject").max(160),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(3000),
});

export const couponValidateSchema = z.object({
  code: z.string().trim().min(2, "Enter a coupon code").max(50),
  plan_id: z.string().uuid("Invalid pricing plan"),
});

export type ProjectInquiryInput = z.infer<typeof projectInquirySchema>;
export type ContactMessageInput = z.infer<typeof contactMessageSchema>;
