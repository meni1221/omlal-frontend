import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import clsx from 'clsx';
import { he } from '@/i18n/he';
import { useGameStore } from '@/store/gameStore';
import { AVATARS, avatarLabel, randomAvatar } from '@/lib/avatars';
import {
  isCompleteCode,
  normalizeCode,
  normalizeName,
  validateCode,
  validateName,
} from '@/lib/validation';
import {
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
import { LinkIcon, PlayIcon, RobotIcon, UsersIcon } from '@/components/ui/Icons';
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
  const [bots, setBots] = useState(0);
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
    const ok = await createRoom(normalizeName(name), avatar, bots);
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
      nameRef.current?.focus();
      return;
    }
    if (codeValidation) {
      setCodeError(codeValidation);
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
        <a href="/" aria-label={he.a11y.homeLink} onClick={(e) => e.preventDefault()}>
          <Logo size={54} />
        </a>
        <button
          type="button"
          onClick={() => setRulesOpen(true)}
          className="min-h-[44px] rounded-full px-3 text-[14px] font-bold text-[var(--color-blue-700)]"
        >
          {he.common.rules}
        </button>
      </header>

      <main className="flex flex-1 flex-col gap-4 px-4 pb-10 pt-2">
        <section className="flex flex-col items-center pt-1 text-center">
          <Logo size={128} className="mb-1" />
          <h1 className="text-balance font-display text-[34px] font-black leading-[1.05] text-[var(--color-navy)]">
            {he.tagline}
          </h1>
          <p className="mt-2 text-[14px] font-medium text-[var(--color-text-secondary)]">
            {he.subtitle}
          </p>
          <p className="mt-1 text-[12px] font-medium text-[var(--color-text-secondary)]">
            {he.home.logoHint}
          </p>
        </section>

        {session && (
          <Card variant="raised" padding="compact" className="border-[var(--color-blue-200)]">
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

        <Card variant="raised" padding="default">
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
            placeholder={he.home.namePlaceholder}
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (nameError) setNameError(null);
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') void handleCreate();
            }}
            maxLength={20}
            autoComplete="nickname"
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

          <div className="mt-4 rounded-[16px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-muted)] p-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 text-[14px] font-bold text-[var(--color-navy)]">
                  <RobotIcon size={16} className="text-[var(--color-blue-700)]" />
                  {he.bots.homeTitle}
                </p>
                <p className="mt-0.5 text-[12px] leading-snug text-[var(--color-text-secondary)]">
                  {he.bots.hint}
                </p>
              </div>
              <Badge tone={bots > 0 ? 'accent' : 'neutral'} size="sm">
                {bots > 0 ? he.bots.count(bots) : he.bots.none}
              </Badge>
            </div>
            <div className="mt-3 flex items-center justify-center gap-5">
              <button
                type="button"
                aria-label={he.common.less}
                disabled={bots === 0 || creating}
                onClick={() => setBots((value) => Math.max(0, value - 1))}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-white text-[24px] font-bold leading-none text-[var(--color-blue-700)] transition active:scale-95 disabled:opacity-40"
              >
                −
              </button>
              <span
                dir="ltr"
                className="min-w-[2ch] text-center font-numeric text-[30px] font-black text-[var(--color-blue-700)]"
              >
                {bots}
              </span>
              <button
                type="button"
                aria-label={he.common.more}
                disabled={bots >= 7 || creating}
                onClick={() => setBots((value) => Math.min(7, value + 1))}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-white text-[24px] font-bold leading-none text-[var(--color-blue-700)] transition active:scale-95 disabled:opacity-40"
              >
                +
              </button>
            </div>
          </div>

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
            <p className="mt-2 text-center text-[12px] text-[var(--color-text-secondary)]">
              {he.home.offlineHint}
            </p>
          )}
          {error && !creating && (
            <p className="mt-2 text-center text-[13px] font-medium text-[var(--color-danger-700)]">
              {error}
            </p>
          )}
        </Card>

        <Card variant="plain" padding="default" className="bg-[var(--color-surface-muted)]">
          <h2 className="font-display text-[19px] font-extrabold text-[var(--color-navy)]">
            {he.home.joinTitle}
          </h2>

          <div className="mb-3 mt-2 flex items-center gap-2">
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
            className="mt-4"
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
            <p className="mt-2 text-center text-[12px] text-[var(--color-text-secondary)]">
              {he.home.joinDisabled}
            </p>
          )}
        </Card>

        <button
          type="button"
          onClick={() => setRulesOpen(true)}
          className="mx-auto min-h-[44px] rounded-full px-4 text-[14px] font-bold text-[var(--color-blue-700)]"
        >
          {he.home.rulesLink}
        </button>
      </main>

      <RulesSheet open={rulesOpen} onClose={() => setRulesOpen(false)} config={config} />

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
