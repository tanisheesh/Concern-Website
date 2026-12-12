
'use client';

import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import SplashScreen from '@/components/splash-screen';
import PageTransition from '@/components/page-transition';
import Header from '@/components/header';
import ClientNavbar from '@/components/client-navbar';
import Footer from '@/components/footer';
import { Toaster } from '@/components/ui/toaster';
import AssessmentButton from '@/components/assessment-button';
import ChatWidget from '@/components/chat-widget';

export default function AppClientShell({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Skip splash on repeat visits within the same browser session
        if (sessionStorage.getItem('splashShown')) {
            setIsLoading(false);
            return;
        }
        const timer = setTimeout(() => {
            setIsLoading(false);
            sessionStorage.setItem('splashShown', '1');
        }, 800);
        return () => clearTimeout(timer);
    }, []);

    return (
        <MotionConfig reducedMotion="user">
            <div className="scroll-progress" aria-hidden />
            <SplashScreen isVisible={isLoading} />
            <Header />
            <ClientNavbar />
            <main className="grow">
            <PageTransition>
                {children}
            </PageTransition>
            </main>
            <Footer />
            <Toaster />
            <AssessmentButton />
            <ChatWidget />
        </MotionConfig>
    );
}
