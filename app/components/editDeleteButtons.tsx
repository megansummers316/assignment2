'use client';

import Link from "next/link";

type Props = {
    id: string;
}

export default function EditDeleteButtons({ id }: Props) {
    return (
        <>
            <div className="cardActions">
                <Link href={`/artPieces/${id}/edit`} className="button">Edit</Link>
                <Link href={`/artPieces/${id}/delete`} className="deleteButton">Delete</Link>
            </div>
        </>
    )
}