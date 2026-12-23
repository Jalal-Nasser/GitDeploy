"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type PaymentStatus = "checking" | "success" | "canceled" | "unknown";

export default function PaymentStatusPage() {
    const [status, setStatus] = useState<PaymentStatus>("checking");

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const installId = params.get("installId");

        if (installId) {
            localStorage.setItem("passgen-install-id", installId);
        }

        if (params.get("success") === "true") {
            setStatus("success");
        } else if (params.get("canceled") === "true") {
            setStatus("canceled");
        } else {
            setStatus("unknown");
        }
    }, []);

    const message = {
        checking: {
            title: "Checking payment status",
            description: "Please wait while we confirm your payment.",
        },
        success: {
            title: "Payment complete",
            description: "Your PassGen purchase was completed successfully.",
        },
        canceled: {
            title: "Payment canceled",
            description: "No payment was completed. You can return to PassGen at any time.",
        },
        unknown: {
            title: "PassGen",
            description: "Return to PassGen to continue.",
        },
    }[status];

    return (
        <main className="flex min-h-[70vh] items-center justify-center bg-background px-4 py-24 text-foreground">
            <section className="w-full max-w-lg rounded-2xl border border-border bg-card p-8 text-center shadow-xl">
                <h1 className="text-balance text-3xl font-bold">{message.title}</h1>
                <p className="mt-4 leading-relaxed text-muted-foreground">{message.description}</p>
                <Link
                    href="/passgen"
                    className="mt-8 inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                    Back to PassGen
                </Link>
            </section>
        </main>
    );
}
