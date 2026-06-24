"use client";

import { motion } from "framer-motion";
import ActionButtons from "@/components/UI/ActionButton";
import "../styles/_not-found.scss";

export default function NotFound() {
    const actions = [
        {
            type: "filled-btn",
            text: "Back to Home Base",
            link: "/",
            variant: "primary"
        },
        {
            type: "border-btn",
            text: "Contact Support",
            link: "/contact",
            variant: "white-border" // Assuming there might be a white variant for dark bg
        }
    ];

    return (
        <main className="not-found-page">
            <div className="drone-bg-element" />
            <div className="container">
                <div className="not-found-content">
                    <motion.div
                        className="glitch-wrapper"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h1 className="error-code">404</h1>
                    </motion.div>

                    <motion.div
                        className="info-box"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                    >
                        <p>
                            The drone you&apos;re looking for has flown out of signal range or
                            the coordinates were incorrect. Let&apos;s get you back to mission control.
                        </p>

                        <div className="actions">
                            <ActionButtons actions={actions} />
                        </div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
}