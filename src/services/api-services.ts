import {
  proxyServerWithInterceptors,
  server,
  serverWithInterceptors,
} from "@/lib/axios-util";
import type {
  ActivateGarageRequest,
  ActivateGarageResponse,
  AddGarageApiResponse,
  AnnouncementApiResponse,
  ChangePasswordResponse,
  CreatePostResponse,
  DeactivateAnnouncementRequest,
  DeactivateAnnouncementResponse,
  GarageFetchResponse,
  GarageFetchResponseById,
  GetAnnouncementApiResponse,
  GetBlogPostsResponse,
  GetDashboardStatsApiResponse,
  GetMechanicById,
  GetMechanicsApiResponse,
  GetUserApiResponse,
  GetUserRepairApiResponse,
  GetUsersApiResponse,
  GetUserWalkinApiResponse,
  MechanicVerificationRequest,
  MechanicVerificationResponse,
  SendOtpResponse,
  SuspendUserRequest,
  SuspendUserResponse,
  UpdatePasswordApiResponse,
  UpdatePasswordFormValues,
  VerifyOtpResponse,
} from "@/types/common";
import type {
  ChangePasswordRequest,
  SendOtpFormValues,
  VerifyOtpFormValues,
} from "@/validator/auth";

const apis = {
  auth: {
    sendOtp: (data: SendOtpFormValues) =>
      server.post<SendOtpResponse>("/recover/send_otp", data),
    resendOtp: () => server.post("/recover/resend_otp"),
    verifyOtp: (data: VerifyOtpFormValues) =>
      server.post<VerifyOtpResponse>("recover/verify_otp", data),
    createNewPassword: (data: ChangePasswordRequest) =>
      server.post<ChangePasswordResponse>("/recover/create_new_password", data),
  },
  dashboard: {
    fetchStats: () =>
      proxyServerWithInterceptors.get<GetDashboardStatsApiResponse>(
        "/dashboard/fetch-stats",
      ),
  },
  garage: {
    addGarage: (data: FormData) =>
      serverWithInterceptors.post<AddGarageApiResponse>(
        "/admin/garage/create",
        data,
      ),
    editGarage: (data: FormData) =>
      serverWithInterceptors.post<AddGarageApiResponse>(
        "/admin/garage/update",
        data,
      ),
    getGarages: () =>
      proxyServerWithInterceptors.get<GarageFetchResponse>("/garage/fetch"),
    getGarageById: (id: string) =>
      proxyServerWithInterceptors.get<GarageFetchResponseById>(`/garage/${id}`),
    activateGarage: (data: ActivateGarageRequest) =>
      serverWithInterceptors.post<ActivateGarageResponse>(
        "/admin/garage/activate",
        data,
      ),
    deactivateGarage: (data: ActivateGarageRequest) =>
      serverWithInterceptors.post<ActivateGarageResponse>(
        "/admin/garage/deactivate",
        data,
      ),
  },
  announcement: {
    createAnnouncement: (data: FormData) =>
      serverWithInterceptors.post<AnnouncementApiResponse>(
        "/admin/announcement/create",
        data,
      ),
    getAnnouncements: (query: string) =>
      proxyServerWithInterceptors.get<GetAnnouncementApiResponse>(
        `/announcement/fetch${query}`,
      ),
    deactivateAnnouncement: (data: DeactivateAnnouncementRequest) =>
      serverWithInterceptors.post<DeactivateAnnouncementResponse>(
        "/admin/announcement/deactivate",
        data,
      ),
  },
  blog: {
    getAllPosts: (query: string) =>
      proxyServerWithInterceptors.get<GetBlogPostsResponse>(
        `/blog/fetch${query}`,
      ),
    createPost: (data: FormData) =>
      serverWithInterceptors.post<CreatePostResponse>(
        "/admin/blog/add_post",
        data,
      ),
    updatePost: (data: FormData) =>
      serverWithInterceptors.post<CreatePostResponse>(
        "/admin/blog/update_post",
        data,
      ),
    archivePost: (data: FormData) =>
      serverWithInterceptors.post<CreatePostResponse>(
        "/admin/blog/archive_post",
        data,
      ),
  },
  mechanic: {
    getMechanics: (query: string) =>
      proxyServerWithInterceptors.get<GetMechanicsApiResponse>(
        `/mechanic/fetch${query}`,
      ),
    getMechanicById: (id: string) =>
      proxyServerWithInterceptors.get<GetMechanicById>(`/mechanic/${id}`),
    approveMechanic: (data: MechanicVerificationRequest) =>
      serverWithInterceptors.post<MechanicVerificationResponse>(
        "/admin/mechanic/verify",
        data,
      ),
    rejectMechanic: (data: MechanicVerificationRequest) =>
      serverWithInterceptors.post<MechanicVerificationResponse>(
        "/admin/mechanic/reject",
        data,
      ),
  },
  user: {
    getUsers: (query: string) =>
      proxyServerWithInterceptors.get<GetUsersApiResponse>(
        `/users/fetch${query}`,
      ),
    getUserById: (id: string) =>
      proxyServerWithInterceptors.get<GetUserApiResponse>(`/users/${id}`),
    suspendUser: (data: SuspendUserRequest) =>
      serverWithInterceptors.post<SuspendUserResponse>(
        "/admin/users/suspend",
        data,
      ),
    activateUser: (data: SuspendUserRequest) =>
      serverWithInterceptors.post<SuspendUserResponse>(
        "/admin/users/unsuspend",
        data,
      ),
    getAWalkin: (id: string) =>
      proxyServerWithInterceptors.get<GetUserWalkinApiResponse>(
        `/users/walkin/${id}`,
      ),
    getARepair: (id: string) =>
      proxyServerWithInterceptors.get<GetUserRepairApiResponse>(
        `/users/repair/${id}`,
      ),
  },
  profile: {
    updatePassword: (data: UpdatePasswordFormValues) =>
      serverWithInterceptors.post<UpdatePasswordApiResponse>(
        "/app/profile/update_password",
        data,
      ),
  },
};

export default apis;
