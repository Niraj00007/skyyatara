export interface EnquiryFormData {
  fullName: string;
  mobileNumber: string;
  destination: string;
  package: string;
  duration?: string;
  travellers: number;
  travelDate: string;
  additionalRequirements?: string;
}

export interface EnquiryModalState {
  isOpen: boolean;
  preselectedDestination?: string;
  preselectedPackage?: string;
  duration?: string;
}
