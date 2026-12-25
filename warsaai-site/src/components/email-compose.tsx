import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { appConfig, composeLinks } from "@/utils/app-config";
import { Check, Copy, Mail } from "lucide-react";
import { useState, type ReactNode } from "react";

interface EmailDraft {
  /** Recipient; defaults to the site's contact address. */
  to?: string;
  subject: string;
  body?: string;
}

interface EmailComposeDialogProps extends EmailDraft {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Copies text and briefly confirms; falls back silently where the clipboard is unavailable. */
const useCopy = () => {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied((current) => (current === key ? null : current)), 2000);
    } catch {
      setCopied(null);
    }
  };
  return { copied, copy };
};

/**
 * Shared email panel. Opening a bare mailto: link depends on the visitor's PC having an
 * email app set up; when it does not, browsers open a blank window. This panel offers
 * Gmail, Outlook on the web, the email app, and copy-to-clipboard, so the message can
 * always be sent.
 */
export const EmailComposeDialog = ({ open, onOpenChange, to = appConfig.contact.email, subject, body = "" }: EmailComposeDialogProps) => {
  const links = composeLinks({ to, subject, body });
  const { copied, copy } = useCopy();
  const fullMessage = `To: ${to}\nSubject: ${subject}${body ? `\n\n${body}` : ""}`;
  const webLink = "flex items-center justify-center gap-2";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Send your message</DialogTitle>
          <DialogDescription>
            Choose how to send it. Your message is ready; nothing is sent until you press send in your email.
          </DialogDescription>
        </DialogHeader>

        <div className="rounded-md border border-border bg-secondary p-3 text-sm">
          <p><span className="font-semibold text-foreground">To:</span> {to}</p>
          <p className="mt-1"><span className="font-semibold text-foreground">Subject:</span> {subject}</p>
          {body && <p className="mt-2 max-h-32 overflow-y-auto whitespace-pre-line text-muted-foreground">{body}</p>}
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <Button asChild>
            <a href={links.gmail} target="_blank" rel="noopener noreferrer" className={webLink}>Open in Gmail</a>
          </Button>
          <Button asChild>
            <a href={links.outlook} target="_blank" rel="noopener noreferrer" className={webLink}>Open in Outlook.com</a>
          </Button>
          <Button asChild variant="outline">
            <a href={links.outlookWork} target="_blank" rel="noopener noreferrer" className={webLink}>Outlook (work or school)</a>
          </Button>
          <Button asChild variant="outline">
            <a href={links.mailto} className={webLink}>
              <Mail className="size-4" aria-hidden="true" />
              Use my email app
            </a>
          </Button>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-border pt-3">
          <Button type="button" variant="secondary" size="sm" onClick={() => copy("message", fullMessage)}>
            {copied === "message" ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
            {copied === "message" ? "Message copied" : "Copy message"}
          </Button>
          <Button type="button" variant="secondary" size="sm" onClick={() => copy("address", to)}>
            {copied === "address" ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
            {copied === "address" ? "Address copied" : `Copy ${to}`}
          </Button>
        </div>
        <p role="status" aria-live="polite" className="sr-only">{copied ? "Copied to clipboard" : ""}</p>
      </DialogContent>
    </Dialog>
  );
};

/** Wraps any trigger: `children(open)` renders it, and calling `open()` shows the email panel. */
export const EmailEnquiry = ({ children, ...draft }: EmailDraft & { children: (open: () => void) => ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      {children(() => setIsOpen(true))}
      <EmailComposeDialog open={isOpen} onOpenChange={setIsOpen} {...draft} />
    </>
  );
};

/** An email address shown as a link that opens the email panel instead of a bare mailto:. */
export const EmailLink = ({
  to = appConfig.contact.email,
  subject = `Enquiry for ${appConfig.name}`,
  body,
  className,
  children,
}: Partial<EmailDraft> & { className?: string; children?: ReactNode }) => (
  <EmailEnquiry to={to} subject={subject} body={body}>
    {(open) => (
      <a
        href={`mailto:${to}`}
        onClick={(event) => {
          event.preventDefault();
          open();
        }}
        className={cn("cursor-pointer", className)}
      >
        {children ?? to}
      </a>
    )}
  </EmailEnquiry>
);
