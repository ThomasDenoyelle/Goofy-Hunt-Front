import { BACK_URL } from "../../config";

interface PlacePhotoProps {
    photoName: string | null;
}


export default function PlacePhoto({ photoName }: PlacePhotoProps) {
    if (!photoName) {
        return null;
    }

    const imageUrl = `${BACK_URL}/uploads/riddlePhotos/${encodeURIComponent(photoName)}`;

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
