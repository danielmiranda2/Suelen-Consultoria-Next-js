import { NextResponse } from "next/server";

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;
const ACCOUNT_ID = process.env.GOOGLE_ACCOUNT_ID;
const LOCATION_ID = process.env.GOOGLE_LOCATION_ID;

export async function GET() {
    const url = `https://mybusiness.googleapis.com/v4/accounts/${ACCOUNT_ID}/locations/${LOCATION_ID}/reviews?key=${GOOGLE_API_KEY}`;

    const res = await fetch(url, {
        headers: {
            Authorization: `Bearer ${process.env.GOOGLE_ACCESS_TOKEN}`,
        },
        cache: "no-store",
    });

    if (!res.ok) {
        return NextResponse.json({ error: "Failed to fetch reviews" }, { status: 500 });
    }

    const data = await res.json();

    // Mapeia e limita para 6
    const reviews = data.reviews
        ?.slice(0, 6)
        .map((review: any) => ({
            review: review.comment,
            name: review.reviewer.displayName,
            rating: review.starRating,
            image: review.reviewer.profilePhotoUrl,
            about: "Cliente",
        })) ?? [];

    return NextResponse.json(reviews);
}
