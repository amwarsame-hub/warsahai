import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { EmailComposeDialog } from "@/components/email-compose";
import { appConfig } from "@/utils/app-config";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";

const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;

const contactFormSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .optional()
    .refine(
      (val) => !val || phoneRegex.test(val),
      "Please enter a valid phone number"
    ),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const ContactForm = () => {
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(null);
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  // The form used to fake a "Message sent successfully!" without sending anything.
  // It now prepares the email and opens the shared email panel (Gmail / Outlook /
  // email app / copy), so the enquiry really reaches the inbox.
  const onSubmit = (data: ContactFormValues) => {
    setDraft({
      subject: `${appConfig.cta.primary}: ${data.subject}`,
      body: [
        `Name: ${data.firstName} ${data.lastName}`,
        `Work email: ${data.email}`,
        data.phone ? `Phone: ${data.phone}` : null,
        "",
        data.message,
      ]
        .filter((line) => line !== null)
        .join("\n"),
    });
  };

  return (
    <section className="py-16 md:py-24">
      <Container className="md:space-y-10 xl:space-y-2xl space-y-8">
        {/* Header Section */}
        <div className="text-center max-w-[612px] mx-auto">
          <h1 className="h2 mb-4">
            Tell Ahmed what needs to work better
          </h1>
          <p className="">
            Discuss custom AI agents, app integrations or cross-departmental
            workflows with {appConfig.name}. Contact Ahmed directly: {appConfig.contact.email} ·
            {" "}{appConfig.contact.phone} · {appConfig.contact.location} · {appConfig.contact.handle}.
          </p>
        </div>

        {/* Form Section */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-w-[822px] mx-auto">
            {/* First Name and Last Name - Two Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>First name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="First name"
                        {...field}
                        className="bg-card border-muted focus:border-primary"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Last name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Last name"
                        {...field}
                        className="bg-card border-muted focus:border-primary"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Email and Phone - Two Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Work email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="Your work email"
                        {...field}
                        className="bg-card border-muted focus:border-primary"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone (optional)</FormLabel>
                    <FormControl>
                      <Input
                        type="tel"
                        placeholder="Your contact number"
                        {...field}
                        className="bg-card border-muted focus:border-primary"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Subject - Full Width */}
            <FormField
              control={form.control}
              name="subject"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>AI service enquiry</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="AI strategy, custom agents or app integrations"
                      {...field}
                      className="bg-card border-muted focus:border-primary"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Message - Full Width */}
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your workflow and scope</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Which workflows take up your time? Tell us about your tools, manual handoffs and what you want to improve."
                      className="min-h-[120px] bg-card border-muted focus:border-primary"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Submit Button */}
            <div className="flex flex-col items-center w-full">
              <Button
                type="submit"
                className="bg-primary text-white hover:bg-primary/90 w-full"
              >
                {appConfig.cta.primary}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <p className="mt-2 text-sm text-muted-foreground">
                Next, choose Gmail, Outlook or your email app to send it.
              </p>
            </div>
          </form>
        </Form>
      </Container>
      <EmailComposeDialog
        open={draft !== null}
        onOpenChange={(open) => !open && setDraft(null)}
        subject={draft?.subject ?? ""}
        body={draft?.body ?? ""}
      />
    </section>
  );
};

export default ContactForm;

