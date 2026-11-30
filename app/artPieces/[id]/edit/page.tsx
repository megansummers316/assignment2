export const instant = false;

import EditArtPieceForm from "@/app/components/editArtPieceForm";
import { ArtPiece } from "@/app/types/artPiece";

export default async function Edit({ params }: { params: { id: string }}) {
    const {id} = await params;
    const apiDomain = process.env.NEXT_PUBLIC_API_DOMAIN!;
    const res: Response = await fetch(`${apiDomain}/artPieces/${id}`);
    if (!res.ok) {
        return ( <h1>Could not load art piece</h1>)
    }
    const artPiece: ArtPiece = await res.json();
    return ( 
        <main>
            <EditArtPieceForm id={id} artPiece={artPiece} />
        </main>
    )
}