import { supabase } from '@/lib/supabase';
import { CreatePuppyDTO, Puppy } from '../types';

export const PuppyService = {

    async getMyPuppies(userId: string): Promise<Puppy[]> {
        const { data, error } = await supabase
        .from('puppies')
        .select('*')
        .eq('owner_id', userId);

        if (error) throw new Error(error.message);
        return data || [];
    },

    async createPuppy(puppy: CreatePuppyDTO): Promise<Puppy> {
        const { data, error } = await supabase
        .from('puppies')
        .insert(puppy)
        .select()
        .single();
        
        if (error) throw new Error(error.message);
        return data || null;
    }
}