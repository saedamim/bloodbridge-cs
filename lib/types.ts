export type RequestStatus = "pending" | "inprogress" | "done" | "canceled";

export type DonationRequest = {
  id: string;
  requesterId: string;
  requesterName: string;
  requesterEmail: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  address: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  message: string;
  status: RequestStatus;
  donor: { id: string; name: string; email: string } | null;
};

export type Paginated<T> = { items: T[]; total: number; page: number; pages: number };
