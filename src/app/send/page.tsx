import EmailSend from "@/components/page/EmailServices/EmailSend";
import React from "react";
import GmailApi from "@/components/page/EmailServices/GmailApi";

export default function Page() {
  return (
    <div className="grid place-items-center h-[calc(100vh-4rem)]">
      <GmailApi></GmailApi>
      <EmailSend></EmailSend>
    </div>
  );
}
