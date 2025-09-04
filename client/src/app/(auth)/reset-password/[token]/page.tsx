import { ResetPasswordView } from "@/modules/views/reset-password-view";
import React from "react";

interface Props {
  params: Promise<{
    token: string;
  }>;
}

const Page = async ({ params }: Props) => {
  const { token } = await params;
  return <ResetPasswordView token={token} />;
};

export default Page;
