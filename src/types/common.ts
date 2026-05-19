import type { JobOrderStatus, RepairStatus } from "@/lib/utils";
import type { updatePasswordSchema } from "@/validator/profile";
import type { HtmlHTMLAttributes } from "react";
import type z from "zod";

// ============================================================================
// BASE TYPES
// ============================================================================
export type IconProps = HtmlHTMLAttributes<SVGElement>;
export type GarageStatus = "active" | "inactive";
export type UserStatus = "active" | "suspended";

export interface QueryParams {
  page: number;
}

export interface ErrorResponse {
  message: string;
}

// ============================================================================
// BASE RESPONSE TYPES
// ============================================================================
interface BaseResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

interface PaginatedResponse<T> {
  current_page: number;
  data: T[];
  first_page_url: string;
  from: number | null;
  last_page: number;
  last_page_url: string;
  links: PaginationLink[];
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number | null;
  total: number;
}

interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

// ============================================================================
// CORE ENTITIES
// ============================================================================



export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  preference: null;
  description: null;
  gender: string;
  country: string;
  state: null;
  city: null;
  dob: string;
  address: null;
  referral_id: string;
  referral_by: string;
  role: string;
  garage_position: string | null;
  garage_id: null;
  status: UserStatus;
  register_status: string;
  allow_push: string;
  terms: string;
  expo_token: null;
  device_id: null;
  platform: string | null;
  google_id: null;
  email_verified_at: null;
  avatar: string;
  created_at: string;
  updated_at: string;
}

export interface Vehicle {
  id: number;
  user_id: string;
  vin: string;
  make: string;
  model: string;
  year: string;
  colour: string;
  engin_type: string;
  milage: string;
  transmission: string;
  plate_number: string;
  status: string;
  is_deleted: string;
  is_tinted: null;
  created_at: string;
  updated_at: string;
  user?: User;
}

export interface Service {
  id: number;
  garage_id: string;
  name: string;
  status: string;
  created_at: string | null;
  updated_at: string | null;
}

export interface Garage {
  id: number;
  user_id: number;
  name: string;
  description: string;
  email: string;
  phone: string;
  state: string;
  status: GarageStatus;
  city: string;
  address: string;
  country: string;
  website: string;
  latitude: number;
  longitude: number;
  rank: number;
  logo: string | null;
  cover_image: string | null;
  updated_at: Date;
  created_at: Date;
  user: User;
  services: Service[];
}

export interface StatusDescription {
  id: number;
  repair_id: string;
  status: RepairStatus;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: number;
  user_id: string;
  garage_id: string;
  repair_id: string;
  rating: string;
  comment: string;
  created_at: string;
  updated_at: string;
  user?: User;
}

export interface EstimateItem {
  id: number;
  estimate_id: string;
  name: string;
  price: string;
  quantity: string;
  discount: string;
  status: string;
  type: string;
  description: null;
  created_at: string;
  updated_at: string;
}

export interface Estimate {
  id: number;
  garage_id: string;
  repair_id: string;
  vehicle_id: string;
  note: null;
  paid_amount: number | null;
  vat: number;
  status: string;
  created_at: string;
  updated_at: string;
  estimate_items?: EstimateItem[];
}

export interface Repair {
  id: number;
  garage_id: string;
  vehicle_id: string;
  service_id: number[];
  alt_garage_name: null;
  description: string;
  cost: null;
  arrival_date: string;
  completion_date: null;
  pickup_date: string;
  status: RepairStatus;
  created_at: string;
  updated_at: string;
  services: Service[];
  garage: Garage;
  vehicle: Vehicle;
  status_descriptions: StatusDescription[];
  reviews: Review[];
  estimate: Estimate | null;
}

export interface Booking {
  id: number;
  user_id: string;
  vehicle_id: string;
  garage_id: string;
  service_id: number[];
  appointment_date: string;
  issue_description: string;
  status: string;
  created_at: string;
  updated_at: string;
  services: Service[];
  garage: Garage;
  vehicle: Vehicle;
}

export interface Walkin {
  id: number;
  user_id: string;
  vehicle_id: string;
  garage_id: string;
  customer_request: string;
  vehicle_checklist: string;
  status: JobOrderStatus;
  received_by: string;
  delivered_by: null;
  date_arrived: string;
  date_delivered: null;
  created_at: string;
  updated_at: string;
  garage: Garage;
  user: User;
  vehicle: Vehicle;
}

export interface Document {
  id: number;
  vehicle_id: string;
  user_id: string;
  document_title: string;
  document_number: string;
  issuance_date: string;
  expiry_date: string;
  renewal_agency: null;
  created_at: string;
  updated_at: string;
  vehicle: Vehicle;
}

export interface FuelTrackEntry {
  id: number;
  user_id: string;
  fuel_station_name: string;
  price_total: string;
  liters: string;
  mileage: string;
  purchased_at: string;
  created_at: string;
  updated_at: string;
}

export interface FuelTracks {
  total_spend: number;
  total_liters: number;
  avg_price_per_liter: number;
  avg_consumption_l_per_100km: null;
  entries: PaginatedResponse<FuelTrackEntry>;
}

export interface Announcement {
  id: number;
  destination: string;
  receivers: string;
  title: string;
  message: string;
  image: null;
  is_active: "1" | "0";
  updated_at: string;
  created_at: string;
}



interface MechanicVerification {
  id: number;
  user_id: string;
  specialization: string;
  certifications: string;
  experience_years: string;
  service_id: number[];
  id_type: string;
  id_front: string;
  id_back: string;
  selfie: string;
  latitude: string;
  longitude: string;
  bio: string;
  status: string;
  rejection_reason: null;
  created_at: string;
  updated_at: string;
}

export interface Post {
  id: number;
  title: string;
  slug: string;
  content: string;
  author: null | string;
  category: string;
  image: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface IPost {
  posts: Post
  total: number
  published: number
  draft: number
}
// ============================================================================
// API RESPONSE TYPES
// ============================================================================

// Auth responses
export type SendOtpResponse = BaseResponse<{ email: string }>;
export type VerifyOtpResponse = BaseResponse<{ user: User }>;
export type ChangePasswordResponse = BaseResponse<{ message: string }>;

export type AddGarageApiResponse = BaseResponse<Garage>;
export type GarageFetchResponse = BaseResponse<Garage[]>;
export type ActivateGarageResponse = BaseResponse<
  GarageFetchResponseById["data"]
>;

export type GetUsersApiResponse = BaseResponse<PaginatedResponse<User>>;

export type SuspendUserResponse = BaseResponse<User>;

export type MechanicVerificationResponse = BaseResponse<MechanicVerification>;


// Blog Responses
export type GetBlogPostsResponse = {
  success: boolean;
  message: string;
  data: {
    total: number;
    published: number;
    draft: number;
    posts: {
      current_page: number;
      data: {
        id: number;
        title: string;
        slug: string;
        content: string;
        author: string;
        category: null | string;
        image: string;
        status: string;
        created_at: string;
        updated_at: string;
      }[];
      first_page_url: string;
      from: number;
      last_page: number;
      last_page_url: string;
      links: {
        url: null | string;
        label: string;
        active: boolean;
      }[];
      next_page_url: null;
      path: string;
      per_page: number;
      prev_page_url: null;
      to: number;
      total: number;
    };
  };
};
export type CreatePostResponse = BaseResponse<Post>;

// Mechanic responses

export interface GetMechanicsApiResponse {
  success: boolean;
  message: string;
  data: {
    total: number;
    verified: number;
    pending: number;
    rejected: number;
    mechanics: {
      current_page: number;
      data: {
        id: number;
        user_id: string;
        specialization: string;
        certifications: string;
        experience_years: string;
        service_id: number[];
        id_type: string;
        id_front: string;
        id_back: string;
        selfie: string;
        latitude: string;
        longitude: string;
        bio: string;
        status: string;
        rejection_reason: null;
        created_at: string;
        updated_at: string;
        user: User;
      }[];
      first_page_url: string;
      from: number;
      last_page: number;
      last_page_url: string;
      links: {
        url: null | string;
        label: string;
        active: boolean;
      }[];
      next_page_url: null;
      path: string;
      per_page: number;
      prev_page_url: null;
      to: number;
      total: number;
    };
  };
}


// Announcement responses
export type AnnouncementApiResponse = BaseResponse<Announcement>;
export type GetAnnouncementApiResponse = BaseResponse<
  PaginatedResponse<Announcement>
>;
export type DeactivateAnnouncementResponse = BaseResponse<Announcement>;

export type GetUserWalkinApiResponse = BaseResponse<Walkin>;
export type GetUserRepairApiResponse = BaseResponse<Repair[]>;

// ===== COMPLEX RESPONSE TYPES =====
export interface GarageFetchResponseById {
  success: boolean;
  message: string;
  data: {
    pending_repairs: number;
    pending_bookings: number;
    inprogress_repairs: number;
    total_earnings: string;
    total_repairs: number;
    total_bookings: number;
    garage: Garage;
    repairs: Repair[];
    garage_services: Service[];
    garage_review: Review[];
    average_rating: number;
  };
}


export interface GetMechanicById {
  success: boolean;
  message: string;
  data: {
    id: number;
    user_id: string;
    specialization: string;
    certifications: string;
    experience_years: string;
    service_id: number[];
    id_type: string;
    id_front: string;
    id_back: string;
    selfie: string;
    latitude: string;
    longitude: string;
    bio: string;
    status: string;
    rejection_reason: null;
    created_at: string;
    updated_at: string;
    average_rating: number;
    reviews_count: number;
    services: {
      id: number;
      name: string;
      status: string;
      created_at: string;
      updated_at: string;
    }[];
    success_rate: number;
    reviews: {
      id: number;
      user_id: string;
      mechanic_id: string;
      request_mechanic_id: string;
      rating: string;
      comment: string;
      created_at: string;
      updated_at: string;
    }[];
    user: {
      id: number;
      name: string;
      email: string;
      phone: null;
      preference: null;
      description: null;
      gender: null;
      country: string;
      state: null;
      city: null;
      dob: null;
      address: null;
      referral_id: string;
      referral_by: string;
      role: string;
      garage_position: null;
      garage_id: null;
      status: string;
      register_status: string;
      allow_push: string;
      terms: string;
      expo_token: null;
      device_id: null;
      platform: string;
      google_id: null;
      email_verified_at: null;
      avatar: string;
      created_at: string;
      updated_at: string;
    };
    requests: {
      id: number;
      user_id: string;
      mechanic_id: string;
      vehicle_id: string;
      latitude: string;
      longitude: string;
      location: null;
      service_id: number[];
      note: null;
      status: string;
      created_at: string;
      updated_at: string;
    }[];
  };
}


export interface GetUserApiResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    vehicles: Vehicle[];
    bookings: PaginatedResponse<Booking>;
    documents: Document[];
    fuel_tracks: FuelTracks;
    walkins: PaginatedResponse<Walkin>;
    repairs: PaginatedResponse<Repair>;
  };
}

export interface GetDashboardStatsApiResponse {
  success: boolean;
  message: string;
  data: {
    total_garages: number;
    total_users: number;
    total_bookings: number;
    total_repairs: number;
    total_walkins: number;
    total_vehicles: number;
    total_transactions: string;
    total_documents: number;
    total_estimates_amount: number;
  };
}

export interface UpdatePasswordApiResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
  };
}

// ============================================================================
// REQUEST TYPES
// ============================================================================
export interface ActivateGarageRequest {
  id: number | string;
}

export interface SuspendUserRequest {
  id: number | string;
}

export interface MechanicVerificationRequest {
  id: number | string;
}

export interface DeactivateAnnouncementRequest {
  id: number;
}

export type UpdatePasswordFormValues = z.infer<typeof updatePasswordSchema>;
