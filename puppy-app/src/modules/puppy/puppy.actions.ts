'use server';

import { supabase } from '@/lib/supabase';
import { revalidatePath } from 'next/cache';

export async function createPuppy(formData: FormData) {
    const name = formData.get('name') as string;
    const breed = formData.get('breed') as string;
    const birth_date = formData.get('birthDate') as string;
    const gender = formData.get('gender') as string;

    if (!name || !breed || !birth_date || !gender) {
        return { error: 'Missing required fields' };
    }

    const { error } = await supabase
    .from('puppies')
    .insert({ name, breed, birth_date, gender });

    if (error) {
        console.error('Error creating puppy:', error);
        throw new Error('Could not create puppy');
    }

    revalidatePath('/');
}