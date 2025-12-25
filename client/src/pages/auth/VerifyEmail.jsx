import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { CheckCircle, XCircle } from 'lucide-react'
import api from '../../services/api'

const VerifyEmail = () => {
  const { token } = useParams()
  const navigate = useNavigate()
  const [status, setStatus] = useState('loading') // loading, success, error

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        await api.get(`/auth/verify-email/${token}`)
        setStatus('success')
        setTimeout(() => navigate('/login'), 3000)
      } catch (error) {
        setStatus('error')
      }
    }

    verifyEmail()
  }, [token, navigate])

  return (
    <div className="w-full max-w-md">
      <div className="card text-center">
        {status === 'loading' && (
          <>
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
            <h2 className="text-2xl font-medium text-navy mb-2">Verifying Email...</h2>
            <p className="text-gray-600 font-light">Please wait while we verify your email address</p>
          </>
        )}

        {status === 'success' && (
          <>
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-success" />
            </div>
            <h2 className="text-2xl font-medium text-navy mb-2">Email Verified!</h2>
            <p className="text-gray-600 font-light mb-4">
              Your email has been successfully verified.
            </p>
            <p className="text-sm text-gray-500 font-light">
              Redirecting to login page...
            </p>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <XCircle size={32} className="text-error" />
            </div>
            <h2 className="text-2xl font-medium text-navy mb-2">Verification Failed</h2>
            <p className="text-gray-600 font-light mb-6">
              The verification link is invalid or has expired.
            </p>
            <button
              onClick={() => navigate('/login')}
              className="btn-primary inline-flex"
            >
              Return to Login
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default VerifyEmail
