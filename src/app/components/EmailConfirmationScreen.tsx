import { Mail, CheckCircle, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { confirmEmail } from '/src/utils/api';

interface EmailConfirmationScreenProps {
  onBack: () => void;
  email: string;
  onConfirm?: () => void;
  onResendEmail?: () => void;
}

export default function EmailConfirmationScreen({ onBack, email, onConfirm, onResendEmail }: EmailConfirmationScreenProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [error, setError] = useState('');

  const handleConfirmEmail = async () => {
    setIsConfirming(true);
    setError('');
    
    try {
      console.log('Confirming email for:', email);
      const result = await confirmEmail(email);
      console.log('Confirmation result:', result);
      
      setIsConfirmed(true);
      
      // Auto-redirect to sign in after 2 seconds
      setTimeout(() => {
        onBack();
      }, 2000);
    } catch (err: any) {
      console.error('Confirmation error:', err);
      const errorMessage = err.message || 'Failed to confirm email';
      setError(errorMessage);
      setIsConfirming(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 bg-gradient-to-br from-orange-50 to-red-50 min-h-screen">
      <button 
        onClick={onBack}
        className="absolute top-4 left-4 size-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-50"
      >
        <ArrowLeft className="size-5" />
      </button>

      {/* Email Icon */}
      <div className={`size-24 rounded-full ${isConfirmed ? 'bg-green-500' : 'bg-gradient-to-br from-orange-500 to-red-600'} flex items-center justify-center mb-6 shadow-lg transition-colors`}>
        {isConfirmed ? (
          <CheckCircle className="size-12 text-white" />
        ) : (
          <Mail className="size-12 text-white" />
        )}
      </div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-center mb-3">
        {isConfirmed ? 'Email Confirmed!' : 'Check Your Email'}
      </h1>
      
      {/* Description */}
      {!isConfirmed && (
        <>
          <p className="text-gray-600 text-center mb-2 max-w-md">
            We've sent a confirmation email to:
          </p>
          
          <p className="text-lg font-bold text-gray-900 mb-6">
            {email}
          </p>

          {/* Instructions */}
          <div className="bg-white rounded-2xl p-6 shadow-lg mb-6 max-w-md w-full">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <CheckCircle className="size-5 text-green-600" />
              Next Steps
            </h3>
            
            <ol className="space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 size-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-sm font-bold">
                  1
                </span>
                <span>Open your email inbox</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 size-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-sm font-bold">
                  2
                </span>
                <span>Click the confirmation link in the email from ZippyEats</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 size-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-sm font-bold">
                  3
                </span>
                <span>Come back here and sign in to your account</span>
              </li>
            </ol>
          </div>

          {/* Info Box */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 max-w-md w-full">
            <p className="text-sm text-blue-800 mb-3">
              <strong>Testing Mode:</strong> No SMTP configured. Click the button below to simulate confirming your email.
            </p>
            <button
              onClick={handleConfirmEmail}
              disabled={isConfirming}
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isConfirming ? 'Confirming...' : '🔗 Simulate Email Confirmation Click'}
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 max-w-md w-full">
              <p className="text-sm text-red-800">
                <strong>Error:</strong> {error}
              </p>
            </div>
          )}
        </>
      )}

      {isConfirmed && (
        <>
          <p className="text-green-600 text-center mb-6 max-w-md font-medium">
            Your email has been confirmed! Redirecting to sign in...
          </p>
          
          <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6 max-w-md w-full">
            <p className="text-sm text-green-800 text-center">
              ✅ You can now sign in with your credentials
            </p>
          </div>
        </>
      )}

      {/* Sign In Button */}
      {!isConfirmed && (
        <button
          onClick={onBack}
          className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-full font-bold hover:from-orange-600 hover:to-red-700 transition-colors shadow-lg"
        >
          Go to Sign In
        </button>
      )}
    </div>
  );
}