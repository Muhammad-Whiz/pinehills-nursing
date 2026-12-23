// ─────────────────────────────────────────────────────────────
// CMS fetch helper — sends credentials, handles 401 redirect
// and unwraps JSON payloads with typed responses.
// ─────────────────────────────────────────────────────────────

export class CmsError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function cmsFetch<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: "include",
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  });

  if (res.status === 401) {
    if (typeof window !== "undefined" && !window.location.pathname.startsWith("/cms/login")) {
      window.location.href = "/cms/login";
    }
    throw new CmsError("Your session has expired. Please sign in again.", 401);
  }

  const json = await res.json().catch(() => null);
  if (!res.ok) {
    throw new CmsError(json?.error || `Request failed (${res.status})`, res.status);
  }
  return json as T;
}

/** Notify the admin shell to refresh sidebar badges. */
export function refreshCmsBadges() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("cms:refresh-badges"));
  }
}

// ─── Shared types ─────────────────────────────────────────────

export type ListResponse<T> = { data: T[]; total: number; page?: number; pageSize?: number };

export type CmsApplication = {
  id: string;
  applicationNo: string;
  fullName: string;
  email: string;
  phone: string;
  cnic: string | null;
  dob: string | null;
  gender: string | null;
  address: string | null;
  city: string | null;
  programSlug: string | null;
  programTitle: string | null;
  qualification: string | null;
  marksObtained: number | null;
  guardianName: string | null;
  guardianPhone: string | null;
  message: string | null;
  status: string;
  source: string;
  createdAt: string;
};

export type CmsMessage = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  status: string;
  createdAt: string;
};

export type CmsCareer = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string | null;
  cnic: string | null;
  address: string | null;
  experience: string | null;
  cvUrl: string | null;
  cvName: string | null;
  status: string;
  createdAt: string;
};

export type CmsNewsArticle = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  coverImage: string | null;
  category: string;
  author: string;
  readMinutes: number;
  published: boolean;
  featured: boolean;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
};

export type CmsGalleryImage = {
  id: string;
  title: string;
  caption: string | null;
  url: string;
  category: string;
  aspectRatio: string;
  sortOrder: number;
  published: boolean;
  createdAt: string;
};

export type CmsLeadershipMember = {
  id: string;
  name: string;
  role: string;
  roleGroup: string;
  photoUrl: string | null;
  message: string | null;
  sortOrder: number;
  published: boolean;
  createdAt: string;
};

export type CmsActivityEntry = {
  id: string;
  action: string;
  entity: string | null;
  entityId: string | null;
  detail: string | null;
  createdAt: string;
  admin: { name: string; email: string } | null;
};

export type CmsStats = {
  counts: {
    applicationsTotal: number;
    applicationsNew: number;
    messagesTotal: number;
    messagesNew: number;
    careersTotal: number;
    newsCount: number;
    galleryCount: number;
  };
  recentApplications: {
    id: string;
    applicationNo: string;
    fullName: string;
    email: string;
    programTitle: string | null;
    status: string;
    createdAt: string;
  }[];
  recentMessages: {
    id: string;
    name: string;
    email: string;
    subject: string | null;
    message: string;
    status: string;
    createdAt: string;
  }[];
  applicationsPerDay: { date: string; count: number }[];
};
