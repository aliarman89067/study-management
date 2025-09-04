import { EmailVerifyView } from "@/modules/views/email-verify-view";
import React from "react";

interface Props {
  params: Promise<{
    email: string;
  }>;
}

const EmailVerifyPage = async ({ params }: Props) => {
  const { email } = await params;
  const decodedEmail = decodeURIComponent(email);
  return <EmailVerifyView email={decodedEmail} />;
};

export default EmailVerifyPage;
