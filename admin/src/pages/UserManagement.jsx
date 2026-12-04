import React, { useEffect, useMemo, useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { api } from '../lib/api';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [busyId, setBusyId] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await api.get('/api/admin/users');
        if (!response.data?.success) throw new Error('The guest book returned no rows.');
        setUsers(response.data.users || []);
      } catch {
        setError('The guest book could not be loaded. Check the API and try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) => {
    const term = searchTerm.toLowerCase();
    return (
      !term ||
      String(user.name || '').toLowerCase().includes(term) ||
      String(user.email || '').toLowerCase().includes(term)
    );
  });

  const stats = useMemo(
    () => ({
      total: users.length,
      active: users.filter((user) => user.status !== 'inactive').length,
      orders: users.reduce((sum, user) => sum + Number(user.totalOrders || 0), 0),
    }),
    [users]
  );

  const toggleUserStatus = async (user) => {
    const id = user._id || user.id;
    const nextStatus = user.status === 'active' ? 'inactive' : 'active';
    setBusyId(id);
    try {
      const response = await api.patch(`/api/admin/users/${id}/status`, { status: nextStatus });
      if (!response.data?.success) throw new Error('Status update failed');
      setUsers((current) =>
        current.map((row) =>
          (row._id || row.id) === id ? { ...row, status: nextStatus } : row
        )
      );
      toast.success(`${user.name || user.email} is now ${nextStatus}`);
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message || 'Could not update the account');
    } finally {
      setBusyId('');
    }
  };

  return (
    <div className="ledger-page">
      <header className="ledger-masthead">
        <div>
          <p className="ledger-kicker">House / guest book</p>
          <h1 className="ledger-title mt-4">
            The guest <em>book.</em>
          </h1>
          <p className="ledger-lede mt-5">
            Storefront accounts, their order counts, and whether the door is open.
            Deactivating an account blocks the next sign-in; it does not delete the record.
          </p>
        </div>
        <dl className="ledger-totals">
          <div>
            <dt>Accounts</dt>
            <dd>{stats.total}</dd>
            <span>{stats.active} active · {stats.total - stats.active} inactive</span>
          </div>
          <div>
            <dt>Orders placed</dt>
            <dd>{stats.orders}</dd>
            <span>across these accounts</span>
          </div>
        </dl>
      </header>

      <section className="ledger-panel mt-8" aria-labelledby="guests-title">
        <div className="ledger-panel__head">
          <h2 id="guests-title">Guests</h2>
          <span className="ledger-panel__meta">{filteredUsers.length} of {users.length}</span>
        </div>

        <div className="ledger-panel__body">
          <label className="relative block">
            <span className="sr-only">Search guests</span>
            <FiSearch
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/40"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by name or email"
              className="w-full border border-ink/15 bg-transparent py-2.5 pl-9 pr-3 text-sm text-ink placeholder:text-ink/35 focus:border-warm-rose focus:outline-none"
            />
          </label>

          {error && <p className="mt-4 text-sm text-[#ff9aae]" role="alert">{error}</p>}

          {loading ? (
            <div className="mt-4 space-y-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="h-14 animate-pulse motion-reduce:animate-none border border-[var(--bb-line)] bg-[var(--bb-line-soft)]" />
              ))}
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="ledger-empty">
              <p>{users.length === 0 ? 'No guests in the book yet.' : 'No guest matches this search.'}</p>
              <p className="mt-2">
                {users.length === 0
                  ? 'A storefront registration will appear here.'
                  : 'Clear the search to see the full book.'}
              </p>
            </div>
          ) : (
            <div className="mt-2">
              <div className="hidden grid-cols-[1.4fr_1fr_0.5fr_0.6fr_0.6fr] gap-3 border-b border-ink/10 pb-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40 md:grid">
                <span>Guest</span>
                <span>Contact</span>
                <span>Orders</span>
                <span>Joined</span>
                <span>Access</span>
              </div>
              {filteredUsers.map((user) => {
                const id = user._id || user.id;
                const active = user.status !== 'inactive';
                return (
                  <article
                    key={id}
                    className="grid gap-2 border-b border-ink/10 py-3 last:border-b-0 md:grid-cols-[1.4fr_1fr_0.5fr_0.6fr_0.6fr] md:items-center md:gap-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm text-ink">{user.name || 'Unnamed guest'}</p>
                      <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-ink/35">
                        {user.role || 'customer'}
                      </p>
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-mono text-[10px] text-ink/60">{user.email}</p>
                      {user.phone && (
                        <p className="truncate font-mono text-[9px] text-ink/40">{user.phone}</p>
                      )}
                    </div>
                    <p className="font-mono text-xs text-ink/70">{Number(user.totalOrders || 0)}</p>
                    <p className="font-mono text-[10px] text-ink/50">{user.joinDate || '—'}</p>
                    <div className="flex items-center gap-2">
                      <span className={`ledger-stamp ${active ? 'ledger-stamp--pistachio' : 'ledger-stamp--berry'}`}>
                        {active ? 'Active' : 'Inactive'}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleUserStatus(user)}
                        disabled={busyId === id}
                        className="ledger-button whitespace-nowrap px-2 py-1 text-[9px] disabled:opacity-40"
                      >
                        {busyId === id ? 'Saving…' : active ? 'Close door' : 'Open door'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default UserManagement;
