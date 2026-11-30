import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import clsx from 'clsx';
import { he } from '@/i18n';
import { useGameStore } from '@/store/gameStore';
import { toast } from '@/store/toastStore';
import { useSettingsStore } from '@/store/settingsStore';
import { SettingsSheet } from '@/components/layout/SettingsSheet';
import { AVATARS, avatarLabel, randomAvatar } from '@/lib/avatars';
import {
  isCompleteCode,
  normalizeCode,
  normalizeName,
  validateCode,
  validateName,
} from '@/lib/validation';
import {
  AssetIcon,
  Avatar,
  Badge,
  Button,
  Card,
  CodeInput,
  Input,
  Logo,
  Sheet,
} from '@/components/ui';
import { ConnectionBanner, useOnlineStatus } from '@/components/layout/ConnectionBanner';
import {
  CardIcon,
  LinkIcon,
  PlayIcon,
  RobotIcon,
  TargetIcon,
  TrophyIcon,
  UsersIcon,
} from '@/components/ui/Icons';
import { RulesSheet } from '@/components/layout/RulesSheet';

export function HomeScreen() {
  const navigate = useNavigate();
  const params = useParams<{ code?: string }>();
  const online = useOnlineStatus();

  const session = useGameStore((s) => s.session);
  const busy = useGameStore((s) => s.busy);
  const error = useGameStore((s) => s.error);
  const config = useGameStore((s) => s.config);
  const createRoom = useGameStore((s) => s.createRoom);
  const joinRoom = useGameStore((s) => s.joinRoom);
  const subscribe = useGameStore((s) => s.subscribe);
  const reset = useGameStore((s) => s.reset);

  const [name, setName] = useState(session?.name ?? '');
  const [avatar, setAvatar] = useState(session?.avatar ?? randomAvatar());
  const [code, setCode] = useState(() => normalizeCode(params.code ?? ''));
  const [nameError, setNameError] = useState<string | null>(null);
  const [codeError, setCodeError] = useState<string | null>(null);
  const botsCount = useSettingsStore((s) => s.botsCount);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [avatarsOpen, setAvatarsOpen] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (params.code) setCode(normalizeCode(params.code));
  }, [params.code]);

  const nameValid = useMemo(() => validateName(name) === null, [name]);
  const codeValid = useMemo(() => isCompleteCode(code), [code]);
  const creating = busy === 'create';
  const joining = busy === 'join';

  const handleCreate = async () => {
    const validation = validateName(name);
    if (validation) {
      setNameError(validation);
      nameRef.current?.focus();
      return;
    }
    setNameError(null);
    const ok = await createRoom(normalizeName(name), avatar, 0);
    if (ok) {
      const roomCode = useGameStore.getState().session?.roomCode;
      if (roomCode) navigate(`/room/${roomCode}`);
    }
  };

  const handlePlayBot = async () => {
    const validation = validateName(name);
    if (validation) {
      setNameError(validation);
      nameRef.current?.focus();
      return;
    }
    setNameError(null);
    const ok = await createRoom(normalizeName(name), avatar, botsCount || 1);
    if (ok) {
      const roomCode = useGameStore.getState().session?.roomCode;
      if (roomCode) navigate(`/room/${roomCode}`);
    }
  };

  const handleJoin = async () => {
    const nameValidation = validateName(name);
    const codeValidation = validateCode(code);
    if (nameValidation) {
      setNameError(nameValidation);
      toast.error(nameValidation); // helper text is hidden on short screens
      nameRef.current?.focus();
      return;
    }
    if (codeValidation) {
      setCodeError(codeValidation);
      toast.error(codeValidation); // helper text is hidden on short screens
      return;
    }
    setNameError(null);
    setCodeError(null);
    const ok = await joinRoom(normalizeCode(code), normalizeName(name), avatar);
    if (ok) {
      const roomCode = useGameStore.getState().session?.roomCode;
      if (roomCode) navigate(`/room/${roomCode}`);
    }
  };

  const handleResume = async () => {
    if (!session) return;
    await subscribe();
    const roomCode = useGameStore.getState().session?.roomCode ?? session.roomCode;
    navigate(`/room/${roomCode}`);
  };

  const handleStartFresh = () => {
    reset();
    setName('');
    setCode('');
    setAvatar(randomAvatar());
  };

  const visibleAvatars = AVATARS.slice(0, 8);

  return (
    <div className="app-shell flex min-h-[100dvh] flex-col">
      <ConnectionBanner />

      <header className="flex items-center justify-between px-4 pt-3">
        <span
          aria-hidden="true"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-blue-100)] text-[var(--color-blue-700)]"
        >
          <AssetIcon name="Game" size={24} tone="orange" />
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            aria-label={he.common.settings}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[var(--color-blue-700)] shadow-[var(--shadow-sm)]"
          >
            <AssetIcon name="Gear" size={22} />
          </button>
          <button
            type="button"
            onClick={() => setRulesOpen(true)}
            aria-label={he.common.rules}
            className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-blue-700)]"
          >
            <AssetIcon name="Help" size={22} tone="orange" />
          </button>
        </div>
      </header>

      <main className="flex flex-1 flex-col gap-4 px-4 pb-10 pt-2">
        <section className="relative flex flex-col items-center pt-3 text-center">
          <span
            aria-hidden="true"
            className="absolute -top-2 h-24 w-32 rounded-full bg-[var(--color-orange-100)] blur-2xl"
          />
          <Logo size={124} className="home-logo mb-1" />
          <h1 className="text-balance font-display text-[26px] font-black leading-[1.1] text-[var(--color-navy)]">
            {he.tagline}
          </h1>
          <p className="home-compact-hide mt-2 text-[14px] font-medium text-[var(--color-text-secondary)]">
            {he.subtitle}
          </p>
          <p className="home-compact-hide mt-1 text-[12px] font-medium text-[var(--color-text-secondary)]">
            {he.home.logoHint}
          </p>
        </section>

        <section
          aria-label={he.rules.title}
          className="home-compact-hide grid grid-cols-3 gap-2"
        >
          {[
            { icon: <CardIcon size={18} />, label: he.rules.roundTitle },
            { icon: <TargetIcon size={18} />, label: he.rules.scoreTitle },
            { icon: <TrophyIcon size={18} />, label: he.rules.goalTitle },
          ].map((step, index) => (
            <div
              key={index}
              className="flex min-h-[76px] flex-col items-center justify-center gap-1.5 rounded-[18px] border border-white bg-white/80 px-2 text-center shadow-[var(--shadow-sm)] backdrop-blur-sm"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-blue-100)] text-[var(--color-blue-700)]">
                {step.icon}
              </span>
              <span className="text-[11px] font-bold leading-tight text-[var(--color-navy)]">
                {step.label}
              </span>
            </div>
          ))}
        </section>

        {session && (
          <Card
            variant="raised"
            padding="compact"
            className="home-compact-hide border-[var(--color-blue-200)]"
          >
            <div className="flex items-center gap-3">
              <Avatar id={session.avatar} name={session.name} size="md" decorative />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-bold text-[var(--color-navy)]">
                  {he.home.resumeTitle(session.roomCode)}
                </p>
                <p className="text-[12px] text-[var(--color-text-secondary)]">{session.name}</p>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <Button variant="primary" size="md" onClick={handleResume} disabled={!online}>
                {he.home.resume}
              </Button>
              <Button variant="ghost" size="md" onClick={handleStartFresh}>
                {he.home.startFresh}
              </Button>
            </div>
          </Card>
        )}

        <Card variant="raised" padding="default" className="compact-card">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-[20px] font-extrabold text-[var(--color-navy)]">
              {he.home.createCardTitle}
            </h2>
            <Badge tone="brand" size="sm" icon={<UsersIcon size={12} />}>
              {config.minPlayers}–{config.maxPlayers} {he.common.players}
            </Badge>
          </div>

          <Input
            ref={nameRef}
            label={he.home.nameLabel}
            placeholder={he.home.nameExample}
            name="playerName"
            autoComplete="nickname"
            spellCheck={false}
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (nameError) setNameError(null);
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') void handleCreate();
            }}
            maxLength={20}
            enterKeyHint="go"
            counter={
              Array.from(name).length >= 16
                ? he.home.nameCounter(Array.from(name).length, 20)
                : undefined
            }
            error={nameError}
          />

          <div className="mt-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[14px] font-semibold text-[var(--color-text-primary)]">
                {he.home.avatarLabel}
              </span>
              <button
                type="button"
                onClick={() => setAvatarsOpen(true)}
                className="min-h-[32px] rounded-full px-2 text-[13px] font-bold text-[var(--color-blue-700)]"
              >
                {he.home.avatarMore}
              </button>
            </div>
            <div
              role="radiogroup"
              aria-label={he.home.avatarLabel}
              className="grid grid-cols-8 gap-1"
            >
              {visibleAvatars.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  role="radio"
                  aria-checked={avatar === preset.id}
                  aria-label={he.a11y.avatarOption(preset.label)}
                  onClick={() => setAvatar(preset.id)}
                  onKeyDown={(event) => {
                    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                    event.preventDefault();
                    const index = visibleAvatars.findIndex((p) => p.id === avatar);
                    const delta = event.key === 'ArrowLeft' ? 1 : -1;
                    const next =
                      visibleAvatars[(index + delta + visibleAvatars.length) % visibleAvatars.length];
                    setAvatar(next.id);
                  }}
                  className={clsx(
                    'flex min-h-[44px] min-w-0 items-center justify-center rounded-full transition active:scale-95',
                    avatar === preset.id
                      ? 'bg-[var(--color-blue-100)] ring-2 ring-[var(--color-blue-500)]'
                      : 'hover:bg-[var(--color-surface-muted)]',
                  )}
                >
                  <Avatar id={preset.id} size="sm" decorative />
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            disabled={!online || creating || joining || !nameValid}
            onClick={() => void handlePlayBot()}
            className="mt-4 flex min-h-[58px] w-full items-center justify-center gap-2 rounded-[18px] border-2 border-[var(--color-orange-300)] bg-[var(--color-orange-100)] px-4 text-[15px] font-extrabold text-[#8a4208] transition active:scale-[0.98] disabled:opacity-50"
          >
            <RobotIcon size={22} />
            <span className="flex flex-col items-start leading-tight">
              <span>{he.home.playBot}</span>
              <span className="text-[11px] font-medium opacity-80">
                {he.bots.count(botsCount)} · {he.home.playBotHint}
              </span>
            </span>
          </button>

          <Button
            className="mt-5"
            size="lg"
            leadingIcon={<PlayIcon size={18} />}
            loading={creating}
            disabled={!online || creating || joining}
            onClick={handleCreate}
          >
            {creating ? he.home.creating : he.home.create}
          </Button>
          {!online && (
            <p className="mt-2 max-w-full break-words text-center text-[12px] text-[var(--color-text-secondary)]">
              {he.home.offlineHint}
            </p>
          )}
          {error && !creating && (
            <p className="mt-2 text-center text-[13px] font-medium text-[var(--color-danger-700)]">
              {error}
            </p>
          )}
        </Card>

        <Card
          variant="plain"
          padding="default"
          className="join-card compact-card bg-[var(--color-surface-muted)]"
        >
          <h2 className="join-title font-display text-[19px] font-extrabold text-[var(--color-navy)]">
            {he.home.joinTitle}
          </h2>

          <div className="home-compact-hide mb-3 mt-2 flex items-center gap-2">
            <Avatar id={avatar} name={name || '?'} size="sm" decorative />
            <span className="min-w-0 flex-1 truncate text-[14px] font-semibold text-[var(--color-navy)]">
              {name.trim() || he.home.namePlaceholder}
            </span>
            <button
              type="button"
              onClick={() => nameRef.current?.focus()}
              className="min-h-[32px] rounded-full px-2 text-[13px] font-bold text-[var(--color-blue-700)]"
            >
              {he.home.identityEdit}
            </button>
          </div>

          <div>
            <CodeInput
              value={code}
              onChange={(next) => {
                setCode(next);
                if (codeError) setCodeError(null);
              }}
              onEnter={() => void handleJoin()}
              disabled={joining}
              error={codeError}
              helper={
                code.length === 5 && !codeValid ? he.home.ambiguous : he.home.joinHelper
              }
            />
          </div>

          <Button
            className="join-button mt-4"
            variant="secondary"
            size="md"
            leadingIcon={<LinkIcon size={17} />}
            loading={joining}
            disabled={!online || joining || creating || !codeValid || !nameValid}
            onClick={handleJoin}
          >
            {joining ? he.home.joining : he.home.join}
          </Button>
          {(!codeValid || !nameValid) && (
            <p className="mt-2 max-w-full break-words text-center text-[12px] text-[var(--color-text-secondary)]">
              {he.home.joinDisabled}
            </p>
          )}
        </Card>

        <button
          type="button"
          onClick={() => setRulesOpen(true)}
          aria-label={he.common.rules}
          className="home-compact-hide mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white text-[var(--color-blue-700)] shadow-[var(--shadow-sm)]"
        >
          <AssetIcon name="Help" size={22} tone="orange" />
        </button>
      </main>

      <RulesSheet open={rulesOpen} onClose={() => setRulesOpen(false)} config={config} />
      <SettingsSheet open={settingsOpen} onClose={() => setSettingsOpen(false)} />

      <Sheet
        open={avatarsOpen}
        onClose={() => setAvatarsOpen(false)}
        title={he.home.avatarMore}
        variant="bottom"
      >
        <div role="radiogroup" aria-label={he.home.avatarLabel} className="grid grid-cols-4 gap-3 pb-4">
          {AVATARS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              role="radio"
              aria-checked={avatar === preset.id}
              onClick={() => {
                setAvatar(preset.id);
                setAvatarsOpen(false);
              }}
              className={clsx(
                'flex min-h-[88px] flex-col items-center justify-center gap-1 rounded-[16px] border p-2 transition active:scale-95',
                avatar === preset.id
                  ? 'border-[var(--color-blue-500)] bg-[var(--color-blue-100)]'
                  : 'border-[var(--color-border-subtle)] bg-white',
              )}
            >
              <Avatar id={preset.id} size="md" decorative />
              <span className="text-[12px] font-semibold text-[var(--color-navy)]">
                {avatarLabel(preset.id)}
              </span>
            </button>
          ))}
        </div>
      </Sheet>
    </div>
  );
}
