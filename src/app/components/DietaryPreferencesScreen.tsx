import { ArrowLeft, Check } from 'lucide-react';
import { useState } from 'react';

interface DietaryPreferencesScreenProps {
  onBack: () => void;
}

export default function DietaryPreferencesScreen({ onBack }: DietaryPreferencesScreenProps) {
  const [selectedDiets, setSelectedDiets] = useState<string[]>(['vegetarian']);
  const [selectedAllergies, setSelectedAllergies] = useState<string[]>(['nuts']);
  const [selectedDislikes, setSelectedDislikes] = useState<string[]>([]);

  const diets = [
    { id: 'vegetarian', label: 'Vegetarian', icon: '🥗' },
    { id: 'vegan', label: 'Vegan', icon: '🌱' },
    { id: 'halal', label: 'Halal', icon: '🕌' },
    { id: 'kosher', label: 'Kosher', icon: '✡️' },
    { id: 'gluten-free', label: 'Gluten-Free', icon: '🌾' },
    { id: 'keto', label: 'Keto', icon: '🥑' },
    { id: 'paleo', label: 'Paleo', icon: '🥩' },
    { id: 'pescatarian', label: 'Pescatarian', icon: '🐟' },
  ];

  const allergies = [
    { id: 'nuts', label: 'Nuts', icon: '🥜' },
    { id: 'dairy', label: 'Dairy', icon: '🥛' },
    { id: 'eggs', label: 'Eggs', icon: '🥚' },
    { id: 'shellfish', label: 'Shellfish', icon: '🦐' },
    { id: 'soy', label: 'Soy', icon: '🫘' },
    { id: 'wheat', label: 'Wheat', icon: '🌾' },
    { id: 'fish', label: 'Fish', icon: '🐠' },
    { id: 'sesame', label: 'Sesame', icon: '🫘' },
  ];

  const dislikes = [
    { id: 'onions', label: 'Onions', icon: '🧅' },
    { id: 'garlic', label: 'Garlic', icon: '🧄' },
    { id: 'cilantro', label: 'Cilantro', icon: '🌿' },
    { id: 'mushrooms', label: 'Mushrooms', icon: '🍄' },
    { id: 'olives', label: 'Olives', icon: '🫒' },
    { id: 'pickles', label: 'Pickles', icon: '🥒' },
    { id: 'tomatoes', label: 'Tomatoes', icon: '🍅' },
    { id: 'peppers', label: 'Peppers', icon: '🌶️' },
  ];

  const toggleSelection = (id: string, list: string[], setList: (list: string[]) => void) => {
    if (list.includes(id)) {
      setList(list.filter(item => item !== id));
    } else {
      setList([...list, id]);
    }
  };

  const handleSave = () => {
    alert('Dietary preferences saved successfully!');
    onBack();
  };

  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-white">
      {/* Header */}
      <div className="px-4 py-4 flex items-center gap-4 border-b border-gray-200 bg-white sticky top-0 z-10">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="size-6" />
        </button>
        <h1 className="text-xl font-bold flex-1">Dietary Preferences</h1>
      </div>

      <div className="px-6 py-6">
        {/* Info Banner */}
        <div className="mb-6 p-4 bg-orange-50 border border-orange-200 rounded-xl">
          <p className="text-sm text-orange-900">
            <strong>🍽️ Personalize your experience!</strong> We'll show you restaurants and dishes that match your preferences.
          </p>
        </div>

        {/* Dietary Requirements */}
        <div className="mb-8">
          <h2 className="text-lg font-bold mb-3">Dietary Requirements</h2>
          <p className="text-sm text-gray-600 mb-4">Select your dietary preferences</p>
          <div className="grid grid-cols-2 gap-3">
            {diets.map((diet) => (
              <button
                key={diet.id}
                onClick={() => toggleSelection(diet.id, selectedDiets, setSelectedDiets)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  selectedDiets.includes(diet.id)
                    ? 'border-orange-500 bg-orange-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{diet.icon}</span>
                  {selectedDiets.includes(diet.id) && (
                    <div className="p-1 bg-gradient-to-r from-orange-500 to-red-600 rounded-full">
                      <Check className="size-4 text-white" />
                    </div>
                  )}
                </div>
                <div className="font-semibold text-left">{diet.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Allergies */}
        <div className="mb-8">
          <h2 className="text-lg font-bold mb-3">Allergies & Intolerances</h2>
          <p className="text-sm text-gray-600 mb-4">Let us know what to avoid</p>
          <div className="grid grid-cols-2 gap-3">
            {allergies.map((allergy) => (
              <button
                key={allergy.id}
                onClick={() => toggleSelection(allergy.id, selectedAllergies, setSelectedAllergies)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  selectedAllergies.includes(allergy.id)
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{allergy.icon}</span>
                  {selectedAllergies.includes(allergy.id) && (
                    <div className="p-1 bg-red-500 rounded-full">
                      <Check className="size-4 text-white" />
                    </div>
                  )}
                </div>
                <div className="font-semibold text-left">{allergy.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Dislikes */}
        <div className="mb-8">
          <h2 className="text-lg font-bold mb-3">Food Dislikes</h2>
          <p className="text-sm text-gray-600 mb-4">Optional - ingredients you prefer to avoid</p>
          <div className="grid grid-cols-2 gap-3">
            {dislikes.map((dislike) => (
              <button
                key={dislike.id}
                onClick={() => toggleSelection(dislike.id, selectedDislikes, setSelectedDislikes)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  selectedDislikes.includes(dislike.id)
                    ? 'border-yellow-500 bg-yellow-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{dislike.icon}</span>
                  {selectedDislikes.includes(dislike.id) && (
                    <div className="p-1 bg-yellow-500 rounded-full">
                      <Check className="size-4 text-white" />
                    </div>
                  )}
                </div>
                <div className="font-semibold text-left">{dislike.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-semibold hover:from-orange-600 hover:to-red-700 transition-colors shadow-lg"
        >
          Save Preferences
        </button>
      </div>
    </div>
  );
}
