"use client"
import InterviewContent from "@/components/InterviewContent";
import React, { Suspense } from "react";

const Page = () => {
    return (
        <Suspense fallback={<div>is loading..</div>}>
            <InterviewContent />
        </Suspense>
    );
};

export default Page;
