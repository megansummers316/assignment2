'use client';

import { ArtPiece } from "../../types/artPiece";
import { register } from "module";
import { useForm, Controller } from "react-hook-form";
import { useRouter } from "next/navigation";

interface FormData {
    category: string;
    title: string;
    year: number;
    artist: string;
}

export default function CreateArtPiece() {
    const router = useRouter();
    //setup react-hook-form
    const {register, handleSubmit, formState: { errors, isSubmitSuccessful }} = useForm<FormData>({
        defaultValues: {
            category: '',
            title: '',
            artist: '',
            year: 0
        }
    });

    const onSubmit = async (data:FormData) => {
        try {
            //build json payload from form data
            const payload = {
                category: data.category,
                title: data.title,
                artist: data.artist,
                year: data.year
            };
            //get server api url from env var
            const apiDomain: string = process.env.NEXT_PUBLIC_API_DOMAIN!;
            //try POST request to server api
            const res: Response = await fetch(`${apiDomain}/artPieces`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json'},
                body: JSON.stringify(payload)
            });
            if (!res.ok) throw new Error("Failed to add art piece");
            const apiResponse = await res.json();
            console.log(apiResponse);
            router.push("/artPieces");
            router.refresh();
        } catch (error: unknown) {
            console.log(error);
        }
    }

    return (
        <main>
            <h1>Add New Art Piece</h1>
            {isSubmitSuccessful && <p className="success">Art Piece Added</p>}
            <form onSubmit={handleSubmit(onSubmit)}>
                <fieldset>
                    <label htmlFor="name">Category</label>
                    <input {...register("category", { required: "Category is required"})} />
                    {errors.category && <span className="error">{errors.category.message}</span>} 
                </fieldset>
                <fieldset>
                    <label htmlFor="name">Title</label>
                    <input {...register("title", { required: "Title is required"})} />
                    {errors.title && <span className="error">{errors.title.message}</span>} 
                </fieldset>
                <fieldset>
                    <label htmlFor="name">Artist</label>
                    <input {...register("artist", { required: "Artist is required"})} />
                    {errors.artist && <span className="error">{errors.artist.message}</span>} 
                </fieldset>
                <fieldset>
                    <label htmlFor="name">Year</label>
                    <input {...register("year", { required: "Year is required"})} />
                    {errors.artist && <span className="error">{errors.artist.message}</span>} 
                </fieldset>
                <button className="button">Save</button>
            </form>
        </main>
    )
}