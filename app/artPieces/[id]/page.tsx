export const instant = false;

import { ArtPiece } from "@/app/types/artPiece";
import { info } from "console";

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
            <h3>Year Created: {artPiece.year}</h3>

            {artPiece.artistInfos?.length > 0 &&
                <>
                    <h3>Artist Information</h3>
                    <ul>
                        {artPiece.artistInfos.map((info) => (
                            <li key={info._id} className="card">
                                <p>Name: {info.name}</p>
                                <p>Date of Birth: {new Date(info.dob).toLocaleDateString()}</p>
                                {info.dod && <p>Date of Death: {new Date(info.dod).toLocaleDateString()}</p>}
                            </li>
                        ))}
                    </ul>
                </>
            }
        </main>
    )
}