export const instant = false;

import { ArtPiece } from "@/app/types/artPiece";
import Link from "next/link";
import EditDeleteButtons from "../components/editDeleteButtons";

export default async function ArtPieces() {
    //get server api url from env var
    const apiDomain: string = process.env.NEXT_PUBLIC_API_DOMAIN!;
    //call server and fetch data
    const res: Response = await fetch(`${apiDomain}/artPieces`, {
        cache: 'no-store'
    });
    //convert response to array of art pieces 
    const artPieces: ArtPiece[] = await res.json();
    return (
        <main>
            <h1>Art Pieces</h1>
            <Link href={"/artPieces/add"} className="button">Add an Art Piece</Link>
            <ul>
                {artPieces.map((artPiece) => (
                    <li key={artPiece._id} className="card">
                        <Link href={`/artPieces/${artPiece._id}`}>
                            <h2>{artPiece.category}</h2>
                            <p>Title: {artPiece.title}</p>
                            <p>Artist: {artPiece.artist}</p>
                            <p>Year: {artPiece.year}</p>
                        </Link>
                        <EditDeleteButtons id={artPiece._id}></EditDeleteButtons>
                    </li>
                ))}
            </ul>
        </main>
    )
}