import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { UserPlus } from 'lucide-react'

const Register = () => {
  const { register } = useAuth()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '',
    ward: '',
    stake: '',
    primaryOrganization: 'RS',
    role: 'Member',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const organizations = [
    { value: 'YW', label: 'Young Women' },
    { value: 'YM', label: 'Young Men' },
    { value: 'RS', label: 'Relief Society' },
    { value: 'EQ', label: 'Elders Quorum' },
    { value: 'Primary', label: 'Primary' },
    { value: 'SA', label: 'Single Adults' },
    { value: 'Ward-Wide', label: 'Ward-Wide' },
  ]

  const roles = [
    { value: 'Member', label: 'Member' },
    { value: 'Committee Member', label: 'Committee Member' },
    { value: 'Leader', label: 'Leader' },
  ]

  const validateForm = () => {
    const newErrors = {}

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    if (formData.password.length < 4) {
      newErrors.password = 'Password must be at least 4 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsLoading(true)
    
    const { confirmPassword, ...registerData } = formData
    await register(registerData)
    
    setIsLoading(false)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: undefined,
      })
    }
  }

  return (
    <div className="w-full max-w-2xl">
      <div className="card">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-medium text-navy mb-2">Create Account</h2>
          <p className="text-gray-500 font-light">Join Activity Planner today</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="label">
                Full Name *
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={handleChange}
                className="input"
                placeholder="John Doe"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="label">
                Email Address *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="input"
                placeholder="you@example.com"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="label">
                Password *
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                className={`input ${errors.password ? 'input-error' : ''}`}
                placeholder="••••••••"
              />
              {errors.password && (
                <p className="mt-1 text-sm text-error">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="label">
                Confirm Password *
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`input ${errors.confirmPassword ? 'input-error' : ''}`}
                placeholder="••••••••"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-error">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <label htmlFor="phoneNumber" className="label">
                Phone Number
              </label>
              <input
                id="phoneNumber"
                name="phoneNumber"
                type="tel"
                value={formData.phoneNumber}
                onChange={handleChange}
                className="input"
                placeholder="(555) 123-4567"
              />
            </div>

            {/* Ward */}
            <div>
              <label htmlFor="ward" className="label">
                Ward/Branch *
              </label>
              <input
                id="ward"
                name="ward"
                type="text"
                required
                value={formData.ward}
                onChange={handleChange}
                className="input"
                placeholder="Example Ward"
              />
            </div>

            {/* Stake */}
            <div>
              <label htmlFor="stake" className="label">
                Stake/District *
              </label>
              <input
                id="stake"
                name="stake"
                type="text"
                required
                value={formData.stake}
                onChange={handleChange}
                className="input"
                placeholder="Example Stake"
              />
            </div>

            {/* Primary Organization */}
            <div>
              <label htmlFor="primaryOrganization" className="label">
                Primary Organization *
              </label>
              <select
                id="primaryOrganization"
                name="primaryOrganization"
                required
                value={formData.primaryOrganization}
                onChange={handleChange}
                className="input"
              >
                {organizations.map((org) => (
                  <option key={org.value} value={org.value}>
                    {org.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Role */}
            <div>
              <label htmlFor="role" className="label">
                Role *
              </label>
              <select
                id="role"
                name="role"
                required
                value={formData.role}
                onChange={handleChange}
                className="input"
              >
                {roles.map((role) => (
                  <option key={role.value} value={role.value}>
                    {role.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary w-full"
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Creating account...
              </span>
            ) : (
              <>
                <UserPlus size={20} />
                Create Account
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600 font-light">
            Already have an account?{' '}
            <Link to="/login" className="text-primary hover:text-primary-dark font-normal">
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Register
