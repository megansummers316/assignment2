export interface ArtPiece {
    _id: string;
    category: string;
    title: string;
    year: number;
    artist: string;
    artistInfos: IArtistInfo[];
}

//child data containing additional artist information
export interface IArtistInfo {
    _id: string;
    name: string;
    dob: Date;
    dod: Date | null;
}