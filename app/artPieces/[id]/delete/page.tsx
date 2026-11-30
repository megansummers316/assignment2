export const instant = false;

import DeleteArtPieceForm from "@/app/components/deleteArtPieceForm";
import { ArtPiece } from "@/app/types/artPiece";

export default async function DeleteArtPiecePage({ params }: { params: { id: string }}) {
    const {id} = await params;
    //fetch selected exercise from db using id in url
    const apiDomain = process.env.NEXT_PUBLIC_API_DOMAIN!;
    const res: Response = await fetch(`${apiDomain}/artPieces/${id}`);
    //if anything goes wrong fetching the exercise
    if (!res.ok) {
        return (<h1>Could not load art piece</h1>)
    }
    const artPiece: ArtPiece = await res.json();
    //not doing anything other than rendering a page for the form to appear
    return (
        <main>
            <h1>Art Piece Details</h1>
            <DeleteArtPieceForm id={id} artPiece={artPiece} />
        </main>
    )
}