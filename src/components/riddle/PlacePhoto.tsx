
interface PlacePhotoProps {
    photoName: string | null;
}

const API_URL = "http://localhost:8000";

export default function PlacePhoto({ photoName }: PlacePhotoProps) {
    if (!photoName) {
        return null;
    }

    const imageUrl = `${API_URL.replace(/\/$/, "")}/uploads/riddlePhotos/${encodeURIComponent(photoName)}`;

    return (
        <div className="mt-4">
            <img
                src={imageUrl}
                alt="Photo du lieu de l'énigme"
                className="w-full max-h-64 rounded-xl object-cover"
                loading="lazy"
            />
        </div>
    );
}
