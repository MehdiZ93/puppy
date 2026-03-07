// src/app/page.tsx
import { supabase } from '@/lib/supabase';
import { createPuppy } from '../src/modules/puppy/puppy.actions'; // On importe l'action

export default async function HomePage() {
  
  // Lecture des données existantes
  const { data: puppies, error } = await supabase
    .from('puppies')
    .select('*')
    .order('created_at', { ascending: false }); // Pour avoir le plus récent en haut

  if (error) {
    return <div className="p-10 text-red-500">Erreur : {error.message}</div>;
  }

  return (
    <main className="p-10 font-sans max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">🐾 Mon Projet Chiot</h1>
      
      {/* --- LE NOUVEAU FORMULAIRE --- */}
      <div className="bg-blue-50 shadow-sm rounded-lg p-6 mb-8 border border-blue-100">
        <h2 className="text-xl font-semibold mb-4 text-blue-800">Ajouter un nouveau chiot</h2>
        
        {/* On relie le formulaire à notre Server Action */}
        <form action={createPuppy} className="flex gap-4 items-end">
          <div className="flex-1">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom du chien</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              required 
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Ex: Rex..."
            />
          </div>
          
          <div className="flex-1">
            <label htmlFor="breed" className="block text-sm font-medium text-gray-700 mb-1">Race</label>
            <input 
              type="text" 
              id="breed" 
              name="breed" 
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Ex: Golden Retriever..."
            />
          </div>

          <div className="flex-1">
            <label htmlFor="birthDate" className="block text-sm font-medium text-gray-700 mb-1">Date de naissance</label>
            <input 
              type="date" 
              id="birthDate" 
              name="birthDate" 
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div className="flex-1">
            <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">Sexe</label>
            <select 
              id="gender" 
              name="gender" 
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          <button 
            type="submit" 
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium h-[42px]"
          >
            Ajouter
          </button>
        </form>
      </div>

      {/* --- LA LISTE DES CHIOTS --- */}
      <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Mes Chiots Enregistrés</h2>
        
        {puppies && puppies.length > 0 ? (
          <ul className="space-y-3">
            {puppies.map((puppy) => (
              <li key={puppy.id} className="text-lg text-gray-700 font-medium flex items-center bg-gray-50 p-3 rounded-md border border-gray-100">
                <span className="text-2xl mr-3">🐶</span> 
                {puppy.name} 
                {puppy.breed && <span className="text-sm text-gray-500 ml-2">({puppy.breed})</span>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 italic">Aucun chiot pour le moment.</p>
        )}
      </div>
    </main>
  );
}