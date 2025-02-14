import EmailSend from "@/components/page/EmailServices/EmailSend";
import React from "react";
import GmailApi from "@/components/page/EmailServices/GmailApi";
import SignIn from "@/components/page/GoogleServices/SignIn";
import UserAvatar from "@/components/page/GoogleServices/UserAvatar";

export default function Page() {
  return (
    <div className="grid place-items-center h-[calc(100vh-4rem)]">
      {/* <GmailApi></GmailApi> */}
      {/* <EmailSend></EmailSend> */}
      <SignIn></SignIn>
      <UserAvatar></UserAvatar>
    </div>
  );
}
