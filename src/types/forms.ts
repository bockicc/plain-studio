export type InquiryType = 'project' | 'single' | 'series';

export type ContactFormValues = {
  fullName: string;
  email: string;
  message: string;
  inquiryTypes: InquiryType[];
};

export type ContactFormErrors = Partial<Record<keyof ContactFormValues | 'form', string>>;

export type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';
