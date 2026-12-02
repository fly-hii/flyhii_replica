export interface ContactSectionContent {
  eyebrow: string;
  heading: string;
  subtitle: string;
  details: {
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    openMapLabel: string;
    mapTitle: string;
  };
  form: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    serviceLabel: string;
    servicePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    submittingLabel: string;
    validation: {
      nameRequired: string;
      nameTooShort: string;
      emailInvalid: string;
      phoneInvalid: string;
      serviceRequired: string;
      messageRequired: string;
      messageTooShort: string;
    };
    toasts: {
      successMessage: string;
      rateLimitMessage: string;
      unconfiguredMessage: string;
      genericErrorMessage: string;
    };
  };
}

export const contactContent: ContactSectionContent = {
  eyebrow: "Contact Us",
  heading: "Let’s Discuss Your Next Build",
  subtitle:
    "Reach our Hyderabad engineering team directly or send project details below.",
  details: {
    addressLabel: "Office Address",
    phoneLabel: "Phone",
    emailLabel: "Email",
    openMapLabel: "Open in Google Maps →",
    mapTitle: "Flyhii Solutions Private Limited office location in Madhapur, Hyderabad",
  },
  form: {
    nameLabel: "Full Name",
    namePlaceholder: "Your name",
    emailLabel: "Work Email",
    emailPlaceholder: "you@company.com",
    phoneLabel: "Phone Number",
    phonePlaceholder: "+91 98765 43210",
    serviceLabel: "Service Needed",
    servicePlaceholder: "Select a service",
    messageLabel: "Project Message",
    messagePlaceholder: "Share your goals, timeline, or questions...",
    submitLabel: "Send Message",
    submittingLabel: "Sending...",
    validation: {
      nameRequired: "Please enter your name.",
      nameTooShort: "Name must be at least 2 characters.",
      emailInvalid: "Please enter a valid email address.",
      phoneInvalid: "Please enter a valid phone number (7–20 digits/characters).",
      serviceRequired: "Please select a service.",
      messageRequired: "Please enter a brief project message.",
      messageTooShort: "Message must be at least 10 characters.",
    },
    toasts: {
      successMessage: "Thank you. Your inquiry has been delivered to our team.",
      rateLimitMessage:
        "Too many inquiries submitted recently. Please wait a few minutes and try again.",
      unconfiguredMessage:
        "[CONFIRM: configure RESEND_API_KEY, CONTACT_FROM_EMAIL, and CONTACT_TO_EMAIL to enable email delivery.]",
      genericErrorMessage:
        "Unable to send your message right now. Please try again shortly.",
    },
  },
};
