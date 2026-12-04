// "use client"
// import InterviewContent from "@/components/InterviewContent";
// import React, { Suspense } from "react";

// const Page = () => {
//     return (
//         <Suspense fallback={<div>is loading..</div>}>
//             <InterviewContent />
//         </Suspense>
//     );
// };

// export default Page;

"use client"
import { useAuth } from "@/hooks/useAuth"
import { useRouter, useSearchParams } from "next/navigation"

const Page = () => {
    const router = useRouter();
    const { isLoggedIn, isLoading: authLoading, user } = useAuth()
    const searchParams = useSearchParams()
    const domain = searchParams.get("domain") || "general"

    return (
        <div>

        </div>
    )
}

export default Page
