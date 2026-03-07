export interface Puppy {
    id: string;
    ownerId: string;
    name: string;
    breed: string | null;
    birthDate: Date | null;
    gender: 'male' | 'female' | null;
    arrivalDate: Date | null;
    avatarUrl: string | null;
}

export type CreatePuppyDTO = Omit<Puppy, 'id'>;
