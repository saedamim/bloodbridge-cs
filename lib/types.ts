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

export type UserRole = "donor" | "volunteer" | "admin";
export type UserStatus = "active" | "blocked";

export type UserRecord = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role: UserRole;
  status: UserStatus;
  bloodGroup?: string;
  district?: string;
  upazila?: string;
};

export type Stats = { totalDonors: number; totalRequests: number; totalFunding: number };

export type Donor = {
  id: string;
  name: string;
  image?: string | null;
  bloodGroup: string;
  district: string;
  upazila: string;
};

export type Fund = { id: string; name: string; amount: number; currency: string; createdAt: string };
export type FundList = Paginated<Fund> & { totalAmount: number };

export type SeriesRange = "daily" | "weekly" | "monthly";
export type RequestSeries = { range: SeriesRange; total: number; points: { start: string; count: number }[] };
