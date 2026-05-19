export interface SessionUser {
  success: boolean;
  message: string;
  data: {
    user: User;
    bearer_token: string;
  };
  id: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  preference: null;
  description: null;
  gender: null | "Male" | "Female";
  country: string;
  state: null;
  city: null;
  dob: null;
  address: null;
  referral_id: string;
  referral_by: string;
  role: string;
  status: string;
  register_status: string;
  allow_push: string;
  terms: string;
  expo_token: null;
  device_id: null;
  platform: null;
  email_verified_at: null;
  avatar: string;
  created_at: string;
  updated_at: string;
  api_token: string;
}
