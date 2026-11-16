import type { ReactNode } from "react";
import Header from "./Header";
import BottomDock from "./BottomDock";

interface MobileLayoutProps {
    children: ReactNode;
}

export default function MobileLayout({ children }: MobileLayoutProps) {
    return (
        <div className="flex h-dvh flex-col bg-base-100">

            <Header />

            <main className="min-h-0 flex-1">
                {children}
            </main>

            <BottomDock />

        </div>
    );
}