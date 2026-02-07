import { ArrowLeft, Camera, Mail, Phone, MapPin, Calendar } from 'lucide-react';
import { useState } from 'react';

export interface ProfileData {
  name: string;
  email: string;
  phone: string;
  address: string;
  dateOfBirth: string;
  avatar?: string;
}

interface EditProfileScreenProps {
  onBack: () => void;
  userName?: string;
  userEmail?: string;
  userPhone?: string;
  userAddress?: string;
  userAvatar?: string;
  onSave: (profileData: ProfileData) => void;
}

export default function EditProfileScreen({ 
  onBack, 
  userName = 'Alex Uche',
  userEmail = 'alex.uche@email.com',
  userPhone = '+1 234 567 8900',
  userAddress = '123 Main Street, New York, NY',
  userAvatar,
  onSave 
}: EditProfileScreenProps) {
  const [profileData, setProfileData] = useState<ProfileData>({
    name: userName,
    email: userEmail,
    phone: userPhone,
    address: userAddress,
    dateOfBirth: '1995-03-15',
    avatar: userAvatar
  });

  const [avatarPreview, setAvatarPreview] = useState<string | null>(userAvatar || null);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const avatarUrl = reader.result as string;
        setAvatarPreview(avatarUrl);
        setProfileData({ ...profileData, avatar: avatarUrl });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    onSave(profileData);
    onBack();
  };

  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-white">
      {/* Header */}
      <div className="px-4 py-4 flex items-center gap-4 border-b border-gray-200 bg-white sticky top-0 z-10">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="size-6" />
        </button>
        <h1 className="text-xl font-bold flex-1">Edit Profile</h1>
        <button 
          onClick={handleSave}
          className="text-orange-500 font-semibold hover:text-orange-600 transition-colors"
        >
          Save
        </button>
      </div>

      {/* Avatar Section */}
      <div className="px-6 py-8 flex flex-col items-center">
        <div className="relative mb-6">
          <div className="size-32 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
            {avatarPreview ? (
              <img src={avatarPreview} alt="Profile" className="size-full object-cover" />
            ) : (
              <svg className="size-20 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
            )}
          </div>
          <label 
            htmlFor="avatar-upload"
            className="absolute bottom-0 right-0 size-10 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center cursor-pointer hover:from-orange-600 hover:to-red-700 transition-colors shadow-lg"
          >
            <Camera className="size-5 text-white" />
          </label>
          <input
            id="avatar-upload"
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
            className="hidden"
          />
        </div>
        <p className="text-sm text-gray-500">Tap to change profile picture</p>
      </div>

      {/* Form Fields */}
      <div className="px-6 space-y-6">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name
          </label>
          <div className="relative">
            <input
              type="text"
              value={profileData.name}
              onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
              placeholder="Enter your full name"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
            <input
              type="email"
              value={profileData.email}
              onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
              placeholder="your.email@example.com"
            />
          </div>
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number
          </label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
            <input
              type="tel"
              value={profileData.phone}
              onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
              placeholder="+1 234 567 8900"
            />
          </div>
        </div>

        {/* Address */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Address
          </label>
          <div className="relative">
            <MapPin className="absolute left-4 top-4 size-5 text-gray-400" />
            <textarea
              value={profileData.address}
              onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors resize-none"
              placeholder="Enter your address"
              rows={3}
            />
          </div>
        </div>

        {/* Date of Birth */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date of Birth
          </label>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
            <input
              type="date"
              value={profileData.dateOfBirth}
              onChange={(e) => setProfileData({ ...profileData, dateOfBirth: e.target.value })}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="pt-4 pb-8">
          <button
            onClick={handleSave}
            className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-semibold hover:from-orange-600 hover:to-red-700 transition-colors shadow-lg"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}