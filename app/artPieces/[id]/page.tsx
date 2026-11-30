export const instant = false;

import { ArtPiece } from "@/app/types/artPiece";

export default async function ArtPieceDetails({ params }: { params: { id: string }}) {
    const { id } = await params;
    const apiDomain: string = process.env.NEXT_PUBLIC_API_DOMAIN!;
    const res: Response = await fetch (`${apiDomain}/artPieces/${id}`, {cache: 'no-store'});

    const artPiece: ArtPiece = await res.json();
    if (!res.ok) {
        return (
            <main>
                <h1>Art Piece not found</h1>
            </main>
        )
    }

    return (
        <main>
            <h1>Details</h1>
            <h2>{artPiece.title}</h2>
            <h5>{artPiece.category}</h5>
            <h3>Artist: {artPiece.artist}</h3>
        </main>
    )
}