import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { loginApi } from '../../api/authApi';
import {
  AlertCircle,
  Loader2,
  Eye,
  EyeOff,
  Shield,
  Lock,
  Users,
  TrendingUp,
  Mail,
  ArrowRight
} from 'lucide-react';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.');
      return;
    }

    setError(null);
    setInfoMessage(null);
    setIsSubmitting(true);

    try {
      const data = await loginApi(email.trim(), password.trim());
      login(data.token, data.user);
      navigate('/');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = (e: React.MouseEvent) => {
    e.preventDefault();
    setError(null);
    setInfoMessage('Please contact your workspace administrator to reset your password.');
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#090b14',
      backgroundImage: `
        radial-gradient(circle at 10% 20%, rgba(99, 102, 241, 0.15), transparent 40%),
        radial-gradient(circle at 90% 80%, rgba(168, 85, 247, 0.12), transparent 40%),
        radial-gradient(circle at 50% 50%, rgba(14, 17, 31, 0.7), #090b14)
      `,
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      padding: '32px 24px',
      boxSizing: 'border-box',
      color: '#f1f5f9'
    }}>
      {/* Main Split Card Container (Strictly Centered horizontally & vertically) */}
      <div style={{
        width: '100%',
        maxWidth: 980,
        margin: '0 auto',
        minHeight: 540,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
        borderRadius: 24,
        overflow: 'hidden',
        boxShadow: '0 24px 70px rgba(0, 0, 0, 0.8), 0 0 50px rgba(99, 102, 241, 0.14)',
        background: '#0e111f',
        border: '1px solid rgba(255, 255, 255, 0.08)'
      }}>

        {/* ── LEFT PANEL: Desk Background & Feature Highlights ─────────── */}
        <div style={{
          position: 'relative',
          backgroundImage: 'linear-gradient(180deg, rgba(8, 10, 18, 0.60) 0%, rgba(8, 10, 18, 0.85) 100%), url("/workspace-desk.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          padding: '48px 44px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          minHeight: 500,
          borderRight: '1px solid rgba(255, 255, 255, 0.08)',
          overflow: 'hidden'
        }}>
          {/* Subtle Ambient Glows */}
          <div style={{
            position: 'absolute', top: -40, left: -40, width: 220, height: 220,
            borderRadius: '50%', background: 'rgba(99, 102, 241, 0.2)', filter: 'blur(70px)', pointerEvents: 'none'
          }} />

          {/* Top Header Logo */}
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: '#ffffff',
                padding: 4,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 6px 20px rgba(99, 102, 241, 0.35)',
                flexShrink: 0
              }}>
                <img src="/evernest-logo.png" alt="Evernest Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#ffffff', letterSpacing: '-0.4px', lineHeight: 1.1 }}>
                  Evernest
                </div>
                <div style={{ fontSize: 11, color: '#818cf8', fontWeight: 600, letterSpacing: '0.02em' }}>
                  Workspace Portal
                </div>
              </div>
            </div>
          </div>

          {/* Center Hero Copy with Gradient Title & Balanced Vertical Spacing */}
          <div style={{ margin: 'auto 0', padding: '24px 0', position: 'relative', zIndex: 2 }}>
            <h1 style={{
              fontSize: 38,
              fontWeight: 800,
              lineHeight: 1.2,
              letterSpacing: '-0.8px',
              marginBottom: 32,
              textShadow: '0 2px 12px rgba(0, 0, 0, 0.6)'
            }}>
              <span style={{ color: '#ffffff', display: 'block' }}>Welcome to</span>
              <span style={{
                background: 'linear-gradient(135deg, #a5b4fc 0%, #6366f1 50%, #818cf8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                display: 'inline-block'
              }}>
                Evernest Workspace
              </span>
            </h1>

            {/* Highlighted Feature Box (Encrypted Enterprise Authentication) */}
            <div style={{
              background: 'rgba(24, 28, 50, 0.65)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1px solid rgba(99, 102, 241, 0.3)',
              borderRadius: 14,
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              marginBottom: 32,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)'
            }}>
              <div style={{
                width: 40,
                height: 40,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Shield size={22} color="#818cf8" style={{ display: 'block' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#ffffff', lineHeight: 1.2 }}>
                  Encrypted Enterprise Authentication
                </div>
                <div style={{ fontSize: 11, color: 'rgba(255, 255, 255, 0.6)', marginTop: 3, lineHeight: 1.3 }}>
                  Your data is protected with industry-leading security.
                </div>
              </div>
            </div>

            {/* 3 Small Feature Items Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
              {/* Feature 1 */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: 'rgba(99, 102, 241, 0.18)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Lock size={15} color="#818cf8" />
                </div>
                <div>
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: '#ffffff' }}>Secure Access</div>
                  <div style={{ fontSize: 10, color: 'rgba(255, 255, 255, 0.55)', marginTop: 3, lineHeight: 1.35 }}>
                    Enterprise-grade protection
                  </div>
                </div>
              </div>

              {/* Feature 2 */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: 'rgba(168, 85, 247, 0.18)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Users size={15} color="#c084fc" />
                </div>
                <div>
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: '#ffffff' }}>Team Connected</div>
                  <div style={{ fontSize: 10, color: 'rgba(255, 255, 255, 0.55)', marginTop: 3, lineHeight: 1.35 }}>
                    Collaborate and achieve more
                  </div>
                </div>
              </div>

              {/* Feature 3 */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: 'rgba(34, 197, 94, 0.18)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <TrendingUp size={15} color="#4ade80" />
                </div>
                <div>
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: '#ffffff' }}>Performance</div>
                  <div style={{ fontSize: 10, color: 'rgba(255, 255, 255, 0.55)', marginTop: 3, lineHeight: 1.35 }}>
                    Track progress and grow
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT PANEL: Elevated Form Card ─────────────────────────── */}
        <div style={{
          padding: '36px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0e111f'
        }}>
          {/* Inner Elevated Glassmorphism Card */}
          <div style={{
            width: '100%',
            maxWidth: 420,
            background: 'linear-gradient(180deg, #13162b 0%, #0f1122 100%)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: 20,
            padding: '36px 32px',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.5), 0 0 30px rgba(99, 102, 241, 0.08)'
          }}>
            {/* Centered Logo & Header */}
            <div style={{ textAlign: 'center', marginBottom: 28 }}>
              <div style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: '#ffffff',
                padding: 5,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 24px rgba(99, 102, 241, 0.4)',
                marginBottom: 14
              }}>
                <img src="/evernest-logo.png" alt="Evernest Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </div>

              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#ffffff', letterSpacing: '-0.3px', margin: 0 }}>
                Welcome Back
              </h2>
              <p style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: 12, marginTop: 4, fontWeight: 400 }}>
                Sign in to your Evernest workspace account
              </p>
            </div>

            {/* Error Alert */}
            {error && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '10px 14px', borderRadius: 8, marginBottom: 18,
                background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.25)',
                color: '#ef4444', fontSize: 12.5
              }}>
                <AlertCircle size={15} style={{ flexShrink: 0 }} />
                <span>{error}</span>
              </div>
            )}

            {/* Info Alert */}
            {infoMessage && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '10px 14px', borderRadius: 8, marginBottom: 18,
                background: 'rgba(99, 102, 241, 0.15)', border: '1px solid rgba(99, 102, 241, 0.3)',
                color: '#818cf8', fontSize: 12.5
              }}>
                <span>{infoMessage}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleLogin}>
              {/* Email Field */}
              <div style={{ marginBottom: 18 }}>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: 'rgba(255, 255, 255, 0.7)', marginBottom: 6 }}>
                  Email Address
                </label>
                <div style={{ position: 'relative' }}>
                  <Mail
                    size={16}
                    color="rgba(255, 255, 255, 0.35)"
                    style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
                  />
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px 14px 12px 42px',
                      background: '#171a33',
                      border: '1px solid rgba(255, 255, 255, 0.09)',
                      borderRadius: 10,
                      color: '#ffffff',
                      fontSize: 13.5,
                      outline: 'none',
                      boxSizing: 'border-box',
                      transition: 'all 0.2s'
                    }}
                    onFocus={e => e.currentTarget.style.borderColor = '#6366f1'}
                    onBlur={e => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.09)'}
                  />
                </div>
              </div>

              {/* Password Field */}
              <div style={{ marginBottom: 12 }}>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: 'rgba(255, 255, 255, 0.7)', marginBottom: 6 }}>
                  Password
                </label>
                <div style={{ position: 'relative' }}>
                  <Lock
                    size={16}
                    color="rgba(255, 255, 255, 0.35)"
                    style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
                  />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px 42px 12px 42px',
                      background: '#171a33',
                      border: '1px solid rgba(255, 255, 255, 0.09)',
                      borderRadius: 10,
                      color: '#ffffff',
                      fontSize: 13.5,
                      outline: 'none',
                      boxSizing: 'border-box',
                      transition: 'all 0.2s'
                    }}
                    onFocus={e => e.currentTarget.style.borderColor = '#6366f1'}
                    onBlur={e => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.09)'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: 14,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: 'rgba(255, 255, 255, 0.45)',
                      cursor: 'pointer',
                      padding: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                    title={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Forgot Password Link */}
              <div style={{ textAlign: 'right', marginBottom: 24 }}>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#818cf8',
                    fontSize: 12,
                    fontWeight: 500,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    textDecoration: 'none'
                  }}
                  onMouseOver={e => e.currentTarget.style.color = '#ffffff'}
                  onMouseOut={e => e.currentTarget.style.color = '#818cf8'}
                >
                  Forgot your password?
                </button>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  width: '100%',
                  padding: '13px',
                  borderRadius: 10,
                  background: 'linear-gradient(135deg, #5b5bf7 0%, #4338ca 100%)',
                  border: 'none',
                  color: '#ffffff',
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: '0.02em',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  boxShadow: '0 4px 20px rgba(91, 91, 247, 0.4)',
                  transition: 'all 0.2s'
                }}
                onMouseOver={e => { if (!isSubmitting) e.currentTarget.style.background = 'linear-gradient(135deg, #7070f9 0%, #5b5bf7 100%)'; }}
                onMouseOut={e => { if (!isSubmitting) e.currentTarget.style.background = 'linear-gradient(135deg, #5b5bf7 0%, #4338ca 100%)'; }}
              >
                {isSubmitting ? (
                  <><Loader2 size={18} style={{ animation: 'spin 0.8s linear infinite' }} /> Signing in...</>
                ) : (
                  <>
                    Sign In to Workspace
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: 20, fontSize: 12.5, color: 'rgba(255, 255, 255, 0.55)' }}>
              New team member?{' '}
              <Link to="/register" style={{ color: '#818cf8', fontWeight: 600, textDecoration: 'none' }}>
                Create an account
              </Link>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
