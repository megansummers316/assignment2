export const instant = false;

import { ArtPiece } from "@/app/types/artPiece";

export default async function ArtPieceDetails({ params }: { params: { id: string }}) {
    const { id } = await params;
    const apiDomain: string = process.env.NEXT_PUBLIC_API_DOMAIN!;
    const res: Response = await fetch (`${apiDomain}/artPieces/${id}`, {cache: 'no-store'});
    if (!res.ok) {
        return (
            <main>
                <h1>Art Piece not found</h1>
            </main>
        )
    }
    const artPiece: ArtPiece = await res.json();
    return (
        <main>
            <h1>Details</h1>
            <h2 className="title">{artPiece.title}</h2>
            <h5 className="category">{artPiece.category}</h5>
            <h3 className="artist">{artPiece.artist}</h3>
            <h3 className="year">{artPiece.year}</h3>

            {artPiece.artistInfos?.length > 0 &&
                <>
                    <ul>
                        {artPiece.artistInfos.map((info) => (
                            <li key={info._id} className="card">
                                <h3>Artist Information:</h3>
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