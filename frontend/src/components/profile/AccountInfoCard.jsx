import { useState } from 'react';
import { User, Mail, Pencil, Check, X } from 'lucide-react';
import { useAuth, updateAuth } from '../../hooks/useAuth';
import { API_URL } from '../../config/api';
import Card from '../Card';
import IconButton from '../IconButton';
import IconTile from '../IconTile';

function AccountInfoCard() {
  const { name, email, token } = useAuth();
  const displayName = name || 'Unknown';
  const displayEmail = email || 'No email';

  const [isEditingName, setIsEditingName] = useState(false);
  const [draftName, setDraftName] = useState('');
  const [savingName, setSavingName] = useState(false);
  const [nameError, setNameError] = useState(null);

  function startEditName() {
    setDraftName(name || '');
    setNameError(null);
    setIsEditingName(true);
  }

  function cancelEditName() {
    setIsEditingName(false);
    setNameError(null);
  }

  async function saveName() {
    const trimmed = draftName.trim();
    if (!trimmed) { setNameError('Name is required'); return; }
    if (trimmed === name) { setIsEditingName(false); return; }
    setSavingName(true);
    setNameError(null);
    try {
      const res = await fetch(`${API_URL}/api/auth/me`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name: trimmed }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || 'Could not save');
      }
      const data = await res.json();
      updateAuth({ name: data.name });
      setIsEditingName(false);
    } catch (err) {
      setNameError(err.message || 'Could not save');
    } finally {
      setSavingName(false);
    }
  }

  return (
    <Card className="p-6 mb-4">
      <h2 className="font-bold text-slate-800 mb-4">Account Info</h2>

      <div className="flex items-center gap-3 mb-4">
        <IconTile className="w-10 h-10 rounded-xl">
          <User className="w-5 h-5 text-rose-500" />
        </IconTile>
        <div className="min-w-0 flex-1">
          <p className="text-xs text-slate-400 mb-0.5">Full name</p>
          {isEditingName ? (
            <input
              type="text"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') saveName();
                else if (e.key === 'Escape') cancelEditName();
              }}
              disabled={savingName}
              autoFocus
              maxLength={80}
              className="w-full text-sm font-semibold text-slate-800 bg-white border border-rose-200 focus:border-rose-400 outline-none rounded-lg px-2 py-1"
            />
          ) : (
            <p className="text-sm font-semibold text-slate-800 truncate">{displayName}</p>
          )}
          {nameError && (
            <p className="text-xs text-red-500 mt-1">{nameError}</p>
          )}
        </div>
        {isEditingName ? (
          <div className="flex items-center gap-1 shrink-0">
            <IconButton
              onClick={saveName}
              disabled={savingName}
              aria-label="Save name"
              className="text-rose-500"
            >
              <Check className="w-4 h-4" />
            </IconButton>
            <IconButton
              onClick={cancelEditName}
              disabled={savingName}
              aria-label="Cancel"
              className="text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </IconButton>
          </div>
        ) : (
          <IconButton
            onClick={startEditName}
            aria-label="Edit name"
            className="text-slate-400 hover:text-rose-500 shrink-0"
          >
            <Pencil className="w-4 h-4" />
          </IconButton>
        )}
      </div>

      <div className="flex items-center gap-3">
        <IconTile className="w-10 h-10 rounded-xl">
          <Mail className="w-5 h-5 text-rose-500" />
        </IconTile>
        <div className="min-w-0">
          <p className="text-xs text-slate-400 mb-0.5">Email</p>
          <p className="text-sm font-semibold text-slate-800 break-all">{displayEmail}</p>
        </div>
      </div>
    </Card>
  );
}

export default AccountInfoCard;
