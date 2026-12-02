export interface DemoModalContent {
  title: string;
  subtitle: string;
  closeAriaLabel: string;
  submitEndpoint: string;
  fields: {
    name: {
      label: string;
      placeholder: string;
    };
    email: {
      label: string;
      placeholder: string;
    };
    phone: {
      label: string;
      placeholder: string;
    };
    preferredDateTime: {
      label: string;
      helperText: string;
    };
    message: {
      label: string;
      placeholder: string;
    };
  };
  validation: {
    nameRequired: string;
    nameTooShort: string;
    nameTooLong: string;
    emailRequired: string;
    emailInvalid: string;
    phoneRequired: string;
    phoneInvalid: string;
    dateTimeRequired: string;
    dateTimeInvalid: string;
    dateTimePast: string;
    messageRequired: string;
    messageTooShort: string;
    messageTooLong: string;
  };
  actions: {
    submitLabel: string;
    submittingLabel: string;
    cancelLabel: string;
    resetLabel: string;
  };
  feedback: {
    unconfiguredEndpointTitle: string;
    unconfiguredEndpointNotice: string;
    successTitle: string;
    successNotice: string;
    errorNotice: string;
  };
}

export const demoModalContent: DemoModalContent = {
  title: "Schedule a Demo",
  subtitle:
    "Tell us about your AI, Cloud, or Full-Stack goals and pick a convenient time slot.",
  closeAriaLabel: "Close Schedule a Demo dialog",
  // Connect to "/api/contact" once API handler is added in Prompt 2
  submitEndpoint: "/api/contact",
  fields: {
    name: {
      label: "Full Name",
      placeholder: "Enter your full name",
    },
    email: {
      label: "Work Email",
      placeholder: "name@company.com",
    },
    phone: {
      label: "Phone Number",
      placeholder: "+91 98765 43210",
    },
    preferredDateTime: {
      label: "Preferred Date & Time",
      helperText: "Select a future date and time in your local timezone.",
    },
    message: {
      label: "Project Details / Message",
      placeholder: "Briefly describe what you would like to cover in the demo...",
    },
  },
  validation: {
    nameRequired: "Please enter your name.",
    nameTooShort: "Name must be at least 2 characters.",
    nameTooLong: "Name must be 100 characters or fewer.",
    emailRequired: "Please enter your email address.",
    emailInvalid: "Please enter a valid email address.",
    phoneRequired: "Please enter your phone number.",
    phoneInvalid: "Please enter a valid phone number (7–20 digits/characters).",
    dateTimeRequired: "Please choose a preferred date and time.",
    dateTimeInvalid: "Please provide a valid date and time.",
    dateTimePast: "Preferred date and time must be in the future.",
    messageRequired: "Please share a short message.",
    messageTooShort: "Message must be at least 10 characters.",
    messageTooLong: "Message must be 1000 characters or fewer.",
  },
  actions: {
    submitLabel: "Request Demo",
    submittingLabel: "Submitting...",
    cancelLabel: "Cancel",
    resetLabel: "Book Another Slot",
  },
  feedback: {
    unconfiguredEndpointTitle: "Request Validated (Email Delivery Pending Config)",
    unconfiguredEndpointNotice:
      "Email delivery requires RESEND_API_KEY and CONTACT_FROM_EMAIL on the server. Meanwhile please contact us via WhatsApp or email.",
    successTitle: "Demo Request Received",
    successNotice: "[CONFIRM: exact post-submission response SLA copy]",
    errorNotice: "Unable to submit your request right now. Please try again shortly.",
  },
};
