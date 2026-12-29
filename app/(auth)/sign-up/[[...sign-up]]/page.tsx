import { SignUp } from "@clerk/nextjs";
import { Suspense } from "react";

export default function Page() {
  return (
    <div className="flex items-center justify-center h-screen">
      <Suspense>
        <SignUp />
      </Suspense>
    </div>
  );
}
