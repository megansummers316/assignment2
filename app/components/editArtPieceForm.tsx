'use client';

import { ArtPiece } from "@/app/types/artPiece";
import { register } from "module";
import { useForm, Controller } from "react-hook-form";
import ArtPieces from "../artPieces/page";
import { useRouter } from "next/navigation";

interface FormData {
    category: string;
    title: string;
    artist: string;
}

type Props = {
    id: string;
    artPiece: ArtPiece;
}

export default function EditArtPieceForm({ id, artPiece }: Props) {
    //setup react-hook-form, populating default values from exercise prop passed from parent page
    const {register, handleSubmit, formState: { errors, isSubmitSuccessful }} = useForm<FormData>({
        defaultValues: {
            category: artPiece.category,
            title: artPiece.title,
            artist: artPiece.artist
        }
    });

    const onSubmit = async (data:FormData) => {
        try {
            const payload = {
                category: data.category,
                title: data.title,
                artist: data.artist
            };
            const apiDomain: string = process.env.NEXT_PUBLIC_API_DOMAIN!;

            const res: Response = await fetch(`${apiDomain}/artPieces`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const apiResponse = await res.json();
            console.log(apiResponse);
        } catch (error: unknown) {
            console.log(error);
        }
    }

    return (
        <>
            {isSubmitSuccessful && <p className="success">Art Piece Updated</p>}
            <form onSubmit={handleSubmit(onSubmit)}>
                <fieldset>
                    <label htmlFor="category">Category</label>
                    <input {...register("category", { required: "Category is required"})} />
                    {errors.category && <span className="error">{errors.category.message}</span>} 
                </fieldset>
                <fieldset>
                    <label htmlFor="title">Title</label>
                    <input {...register("title", {required: "Title is required"})} />
                    {errors.title && <span className="error">{errors.title.message}</span>} 
                </fieldset>
                <fieldset>
                    <label htmlFor="artist">Artist</label>
                    <input {...register("artist", {required: "Artist is required"})} />
                    {errors.artist && <span className="error">{errors.artist.message}</span>} 
                </fieldset>
                <button>Save</button>
            </form>
        </>
    )
}