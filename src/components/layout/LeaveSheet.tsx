import { he } from '@/i18n/he';
import { Button, Sheet } from '@/components/ui';

export interface LeaveSheetProps {
  open: boolean;
  onClose: () => void;
  onLeave: () => void;
  isHost: boolean;
  busy?: boolean;
}

export function LeaveSheet({ open, onClose, onLeave, isHost, busy = false }: LeaveSheetProps) {
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={he.lobby.leaveTitle}
      variant="modal"
      dismissible={!isHost}
      footer={
        <div className="flex flex-col gap-2 pb-1">
          <Button variant="danger" size="lg" loading={busy} onClick={onLeave}>
            {isHost ? he.lobby.leaveConfirmHost : he.lobby.leaveConfirmGuest}
          </Button>
          <Button variant="ghost" size="md" onClick={onClose} disabled={busy}>
            {he.common.cancel}
          </Button>
        </div>
      }
    >
      <p className="text-[15px] leading-6 text-[var(--color-text-secondary)]">
        {isHost ? he.lobby.leaveBodyHost : he.lobby.leaveBodyGuest}
      </p>
    </Sheet>
  );
}
