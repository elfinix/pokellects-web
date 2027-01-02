import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, BookOpenCheck, ChartNoAxesCombined, Flame, Gamepad2, Loader2, UserRound } from 'lucide-react';
import { useAuthActions } from '@convex-dev/auth/react';
import { useAuth } from '@/context/AuthContext';
import { useHotkeys } from '@/hooks/useHotkeys';
import { PokellectsLogo } from '@/shared/components';
import {
  LOGIN_COPY,
  LOGIN_GUEST_TRANSITION_MS,
  LOGIN_SILHOUETTE_INTERVAL_MS,
  MYSTERY_POKEMON,
} from './Login.constants';
import { LOGIN_STYLES } from './Login.styles';
import { LoginForm } from './components/LoginForm';

interface LoginPageProps {
  onBackToLanding: () => void;
  onLoginSuccess: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onBackToLanding, onLoginSuccess }) => {
  const { currentUser, loginAsGuest } = useAuth();
  const { signIn } = useAuthActions();

  const [mode, setMode] = useState<'signIn' | 'signUp'>('signIn');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [username, setUsername] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGuestLoading, setIsGuestLoading] = useState(false);
  const [silhouetteIndex, setSilhouetteIndex] = useState(0);

  const handleGuestLogin = () => {
    if (isSubmitting || isGuestLoading) return;
    setErrorMessage(null);
    setIsGuestLoading(true);
    window.setTimeout(() => {
      loginAsGuest();
    }, LOGIN_GUEST_TRANSITION_MS);
  };

  useHotkeys('Escape', onBackToLanding);

  useEffect(() => {
    MYSTERY_POKEMON.forEach((item) => {
      const img = new Image();
      img.src = item.spriteUrl;
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSilhouetteIndex((prev) => (prev + 1) % MYSTERY_POKEMON.length);
    }, LOGIN_SILHOUETTE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!identifier.trim() && mode === 'signIn') {
      setErrorMessage(LOGIN_COPY.usernameRequiredError);
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.set('username', mode === 'signUp' ? username : identifier);
      formData.set('password', password);
      formData.set('flow', mode);
      if (mode === 'signUp') formData.set('firstName', firstName);
      await signIn('password', formData);
    } catch (error) {
      const message = error instanceof Error ? error.message : '';
      setErrorMessage(
        message.includes('InvalidAccountId') ||
          message.includes('InvalidSecret') ||
          message.includes('Invalid credentials')
          ? LOGIN_COPY.invalidCredentialsError
          : LOGIN_COPY.genericSignInError
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (currentUser) onLoginSuccess();
  }, [currentUser, onLoginSuccess]);

  const currentSilhouette = MYSTERY_POKEMON[silhouetteIndex];

  return (
    <div className={LOGIN_STYLES.pageRoot}>
      <div className={LOGIN_STYLES.bgOrbTopRight} />
      <div className={LOGIN_STYLES.bgOrbBottomLeft} />
      <div className={LOGIN_STYLES.bgOrbTopCenter} />

      <header className={LOGIN_STYLES.header}>
        <div className={LOGIN_STYLES.headerRow}>
          <button type="button" onClick={onBackToLanding} className={LOGIN_STYLES.backButton}>
            <ArrowLeft className={LOGIN_STYLES.backIcon} />
            <span>{LOGIN_COPY.backToHome}</span>
          </button>

          <div className={LOGIN_STYLES.brandWrap}>
            <PokellectsLogo size={32} className={LOGIN_STYLES.brandLogo} />
            <span className={LOGIN_STYLES.brandText}>{LOGIN_COPY.brandName}</span>
          </div>
        </div>
      </header>

      <main className={LOGIN_STYLES.main}>
        <div className={LOGIN_STYLES.grid}>
          <div className={LOGIN_STYLES.showcasePanel}>
            <div className={LOGIN_STYLES.showcaseBadgeWrap}>
              <div className={LOGIN_STYLES.showcaseBadge}>
                <Flame className={LOGIN_STYLES.showcaseFlameIcon} />
                <span>{LOGIN_COPY.showcaseBadge}</span>
              </div>
            </div>

            <div className={LOGIN_STYLES.silhouetteStage}>
              <AnimatePresence>
                <motion.div
                  key={`glow-${currentSilhouette.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                  className={`${LOGIN_STYLES.silhouetteGlowBase} ${currentSilhouette.bgGlow}`}
                />
              </AnimatePresence>

              <div className={LOGIN_STYLES.silhouetteRingOuter} />
              <div className={LOGIN_STYLES.silhouetteRingDashed} />

              <div className={LOGIN_STYLES.silhouetteImgFrame}>
                <AnimatePresence>
                  <motion.img
                    key={currentSilhouette.id}
                    src={currentSilhouette.spriteUrl}
                    alt={LOGIN_COPY.mysteryAlt}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.7, ease: 'easeInOut' }}
                    loading="eager"
                    decoding="async"
                    className={LOGIN_STYLES.silhouetteImg}
                  />
                </AnimatePresence>
              </div>
            </div>

            <div className={LOGIN_STYLES.showcaseCopyWrap}>
              <h2 className={LOGIN_STYLES.showcaseHeading}>
                {LOGIN_COPY.showcaseTitlePrefix}
                <span className={LOGIN_STYLES.showcaseAccent}>{LOGIN_COPY.showcaseTitleAccent}</span>
                {LOGIN_COPY.showcaseTitleSuffix}
              </h2>
              <p className={LOGIN_STYLES.showcaseSubtitle}>{LOGIN_COPY.showcaseSubtitle}</p>

              <div className={LOGIN_STYLES.dotsRow}>
                {MYSTERY_POKEMON.map((poke, idx) => {
                  const isActive = idx === silhouetteIndex;
                  return (
                    <motion.button
                      key={poke.id}
                      type="button"
                      onClick={() => setSilhouetteIndex(idx)}
                      aria-label={`${LOGIN_COPY.silhouetteAriaPrefix} ${idx + 1}`}
                      layout
                      initial={false}
                      animate={{ width: isActive ? 24 : 6 }}
                      transition={{ type: 'spring', stiffness: 350, damping: 26 }}
                      className={LOGIN_STYLES.dotButton}
                    >
                      <motion.div
                        animate={{ opacity: isActive ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                        className={LOGIN_STYLES.dotFill}
                      />
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className={LOGIN_STYLES.formPanel}>
            <div className={LOGIN_STYLES.formTopBar} />

            <div className={LOGIN_STYLES.formHeaderWrap}>
              <h1 className={LOGIN_STYLES.formHeading}>
                {mode === 'signUp' ? LOGIN_COPY.signUpTitle : LOGIN_COPY.signInTitle}
              </h1>
              <p className={LOGIN_STYLES.formSubheading}>
                {mode === 'signUp' ? LOGIN_COPY.signUpSubtitle : LOGIN_COPY.signInSubtitle}
              </p>
            </div>

            <div className={LOGIN_STYLES.formBodyWrap}>
              <LoginForm
                mode={mode}
                identifier={identifier}
                setIdentifier={setIdentifier}
                password={password}
                setPassword={setPassword}
                firstName={firstName}
                setFirstName={setFirstName}
                username={username}
                setUsername={setUsername}
                errorMessage={errorMessage}
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting || isGuestLoading}
              />
            </div>

            <div className={LOGIN_STYLES.formFooterWrap}>
              {mode === 'signIn' && (
                <>
                  <div className={LOGIN_STYLES.dividerRow}>
                    <div className={LOGIN_STYLES.dividerLine} />
                    <span className={LOGIN_STYLES.dividerText}>{LOGIN_COPY.dividerLabel}</span>
                    <div className={LOGIN_STYLES.dividerLine} />
                  </div>

                  <button
                    type="button"
                    disabled={isSubmitting || isGuestLoading}
                    onClick={handleGuestLogin}
                    className={LOGIN_STYLES.guestButton}
                  >
                    {isGuestLoading ? (
                      <>
                        <Loader2 className={LOGIN_STYLES.guestSpinner} />
                        <span>{LOGIN_COPY.guestLoadingLabel}</span>
                      </>
                    ) : (
                      <>
                        <UserRound className={LOGIN_STYLES.guestIcon} />
                        <span>{LOGIN_COPY.guestButtonLabel}</span>
                      </>
                    )}
                  </button>

                  <div className={LOGIN_STYLES.journeyCard}>
                    <p className={LOGIN_STYLES.journeyTitle}>{LOGIN_COPY.journeyTitle}</p>
                    <div className={LOGIN_STYLES.journeyGrid}>
                      {LOGIN_COPY.journeyHighlights.map((item) => (
                        <div key={item.id} className={LOGIN_STYLES.journeyItem}>
                          {item.id === 'pokedex' && <BookOpenCheck className={LOGIN_STYLES.journeyIconRose} />}
                          {item.id === 'progress' && <ChartNoAxesCombined className={LOGIN_STYLES.journeyIconViolet} />}
                          {item.id === 'games' && <Gamepad2 className={LOGIN_STYLES.journeyIconAmber} />}
                          <span className={LOGIN_STYLES.journeyLabel}>{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <div className={LOGIN_STYLES.modeToggleWrap}>
                {mode === 'signUp' ? LOGIN_COPY.haveAccountPrompt : LOGIN_COPY.newToAppPrompt}{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode(mode === 'signUp' ? 'signIn' : 'signUp');
                    setErrorMessage(null);
                  }}
                  className={LOGIN_STYLES.modeToggleBtn}
                >
                  {mode === 'signUp' ? LOGIN_COPY.switchToSignIn : LOGIN_COPY.switchToSignUp}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LoginPage;
