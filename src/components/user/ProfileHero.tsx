interface ProfileHeroProps {
    avatarUrl: string;
    firstname: string;
    lastname: string;
    subtitle?: string;
    onEditAvatar?: () => void;
}

export default function ProfileHero({ avatarUrl, firstname, lastname, subtitle, onEditAvatar }: ProfileHeroProps) {
    return (
        <section className="card rounded-[24px] border-[3px] border-black bg-base-100 shadow-[0_4px_0_#000]">
            <div className="card-body items-center gap-3 p-5 text-center">
                <div className="relative">
                    <div className="h-32 w-32 overflow-hidden rounded-full border-[3px] border-black bg-cream-custom">
                        <img
                            className="h-full w-full object-cover"
                            alt={`Avatar de ${firstname} ${lastname}`}
                            src={avatarUrl}
                        />
                    </div>

                    {onEditAvatar && (
                        <button
                            type="button"
                            className="btn btn-circle btn-sm absolute -bottom-1 -right-1 border-2 border-black bg-secondary text-white shadow-[0_2px_0_#000] hover:bg-secondary"
                            onClick={onEditAvatar}
                            title="Modifier l'avatar"
                            aria-label="Modifier l'avatar"
                        >
                            <i className="fa-solid fa-camera text-sm"></i>
                        </button>
                    )}
                </div>

                <div>
                    <h2 className="text-3xl leading-tight">
                        {firstname} {lastname}
                    </h2>
                    {subtitle && (
                        <p className="mt-1 font-sans text-sm font-medium text-black/60">
                            {subtitle}
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
}
