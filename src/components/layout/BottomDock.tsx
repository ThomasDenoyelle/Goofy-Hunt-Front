import { Link, useLocation } from "wouter";

export default function BottomDock() {
    const [location] = useLocation();

    const communityActive = location.startsWith("/community");
    const huntsActive = location.startsWith("/hunts") || location === "/";
    const profilActive = location.startsWith("/users/me") || location === "/";

    if (location === "/login" || location === "/register") {
        return;
    }

    return (
        <nav className="flex h-23 shrink-0 items-center justify-around bg-primary px-2">
            <Link
                href="/community"
                className={`flex min-w-23 flex-col items-center gap-1 text-[13px] font-bold no-underline ${
                    communityActive
                        ? "text-base-100"
                        : "text-base-100"
                }`}
            >
                <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full bg-base-100 text-[17px] ${
                        communityActive
                            ? "text-secondary"
                            : "text-primary"
                    }`}
                >
                    <i className="fa-solid fa-users"></i>
                </span>

                <span>Communauté</span>
            </Link>

            <Link
                href="/hunts"
                className={`flex min-w-23 flex-col items-center gap-1 text-[13px] font-bold no-underline ${
                    huntsActive
                        ? "text-base-100"
                        : "text-base-100"
                }`}
            >
                <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full bg-base-100 text-[17px] ${
                        huntsActive
                            ? "text-secondary"
                            : "text-primary"
                    }`}
                >
                    <i className="fa-solid fa-map"></i>
                </span>

                <span>Chasses</span>
            </Link>

            <Link
                href="/users/me"
                className={`flex min-w-23 flex-col items-center gap-1 text-[13px] font-bold no-underline ${
                    profilActive
                        ? "text-base-100"
                        : "text-base-100"
                }`}
            >
                <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full bg-base-100 text-[17px] ${
                        profilActive
                            ? "text-secondary"
                            : "text-primary"
                    }`}
                >
                    <i className="fa-solid fa-user"></i>
                </span>

                <span>Profile</span>
            </Link>
        </nav>
    );
}