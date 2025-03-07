import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuth } from "../basequery";

export interface IScheduleNotificationRequest {
  email_content: string;
  hours_before_stop_time: number;
}

export interface IScheduleNotificationResponse {
  success: boolean;
  message: string;
}

export const notificationApi = createApi({
  reducerPath: "notificationApi",
  baseQuery: baseQueryWithAuth,
  endpoints: (build) => ({
    sendNotification: build.mutation<
      IScheduleNotificationResponse,
      IScheduleNotificationRequest
    >({
      query: (body) => ({
        url: "https://election.thearlyearschoolimited.com/web/notify",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useSendNotificationMutation } = notificationApi;
