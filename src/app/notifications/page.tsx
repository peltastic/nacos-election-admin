"use client";
import DashboardLayout from "@/components/DashboardLayout";
import React, { useState } from "react";
import { Formik } from "formik";
import Input from "@/components/Input";
import Spinner from "@/components/Spinner";
import { useSendNotificationMutation } from "@/lib/features/notification"; 

const NotificationForm = () => {
  const [sendNotification, { isLoading }] = useSendNotificationMutation();

  return (
    <div className="py-[5rem] px-[3rem] text-white">
      <DashboardLayout>
        <div className="w-[70%] px-[5rem]">
          <div className="mt-[3rem] text-white">
            <h1 className="text-4xl font-bold text-center">
              Schedule Notification
            </h1>
            <Formik
              initialValues={{ content: "", hoursBeforeStop: "" }}
              validate={(values) => {
                const errors: Record<string, string> = {};
                if (!values.content.trim()) {
                  errors.content = "Email content is required";
                }
                if (!values.hoursBeforeStop) {
                  errors.hoursBeforeStop = "Time before stop is required";
                } else if (isNaN(Number(values.hoursBeforeStop))) {
                  errors.hoursBeforeStop = "Must be a valid number";
                }
                return errors;
              }}
              onSubmit={async (values, { setErrors, resetForm }) => {
                try {
                  await sendNotification({
                    email_content: values.content,
                    hours_before_stop_time: Number(values.hoursBeforeStop),
                  }).unwrap();
                  alert("Notification scheduled successfully!");
                  resetForm();
                } catch (error) {
                  console.error("Failed to schedule notification:", error);
                  setErrors({ content: "Failed to send notification" });
                }
              }}
            >
              {({ values, errors, handleChange, handleBlur, handleSubmit }) => (
                <form onSubmit={handleSubmit}>
                  <div className="bg-[#22222266] px-8 mx-auto mt-[5rem] py-10 w-[30rem] rounded-lg">
                    <div className="mb-4">
                      <label className="block text-sm font-semibold mb-2">
                        Email Content
                      </label>
                      <textarea
                        name="content"
                        value={values.content}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="w-full h-24 p-2 text-black rounded-md outline-none"
                        placeholder="Enter the email content..."
                      />
                      {errors.content && (
                        <div className="text-red-400 text-sm mt-1">
                          {errors.content}
                        </div>
                      )}
                    </div>

                    <div className="mb-6">
                      <label className="block text-sm font-semibold mb-2">
                        Hours Before Stop Time
                      </label>
                      <Input
                        type="number"
                        name="hoursBeforeStop"
                        value={values.hoursBeforeStop}
                        changed={handleChange}
                        onBlur={handleBlur}
                        className="w-full p-2 text-black rounded-md outline-none"
                        placeholder="e.g. 3"
                        label={""}
                      />
                      {errors.hoursBeforeStop && (
                        <div className="text-red-400 text-sm mt-1">
                          {errors.hoursBeforeStop}
                        </div>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="disabled:opacity-50 font-semibold bg-blue-400 px-5 py-2 w-full rounded-md mt-6 flex justify-center"
                    >
                      {isLoading ? <Spinner /> : "Schedule Notification"}
                    </button>
                  </div>
                </form>
              )}
            </Formik>
          </div>
        </div>
      </DashboardLayout>
    </div>
  );
};

export default NotificationForm;
