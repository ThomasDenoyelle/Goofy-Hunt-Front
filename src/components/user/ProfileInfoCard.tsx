interface ProfileInfoItem {
    icon: string;
    label: string;
    value: string;
}

interface ProfileInfoCardProps {
    items: ProfileInfoItem[];
}

export default function ProfileInfoCard({ items }: ProfileInfoCardProps) {
    return (
        <section className="card rounded-[18px] border-[3px] border-black bg-base-100">
            <ul className="divide-y-2 divide-black/10">
                {items.map((item) => (
                    <li key={item.label} className="flex items-center gap-3 px-4 py-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/15 text-secondary">
                            <i className={`fa-solid ${item.icon}`}></i>
                        </span>

                        <div className="min-w-0">
                            <p className="text-xs font-bold text-black/50">{item.label}</p>
                            <p className="truncate font-sans text-base font-semibold text-black">
                                {item.value}
                            </p>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}
