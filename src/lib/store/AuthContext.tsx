import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Address, Order, User } from "./types";

type PublicUser = Omit<User, "passwordHash">;
type AuthCtx = {
  user: PublicUser | null;
  login: (email: string, password: string) => { ok: boolean; message: string };
  signup: (name: string, email: string, password: string) => { ok: boolean; message: string };
  logout: () => void;
  addOrder: (order: Order) => void;
  addAddress: (a: Omit<Address, "id">) => void;
  removeAddress: (id: string) => void;
  updateProfile: (patch: { name?: string }) => void;
};

const Ctx = createContext<AuthCtx | null>(null);
const LS_USERS = "poushtiq.auth.users";
const LS_CURRENT = "poushtiq.auth.current";

function demoHash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return `demo:${h.toString(36)}`;
}

function readUsers(): User[] {
  try {
    const raw = localStorage.getItem(LS_USERS);
    return raw ? (JSON.parse(raw) as User[]) : [];
  } catch {
    return [];
  }
}
function writeUsers(u: User[]) {
  try { localStorage.setItem(LS_USERS, JSON.stringify(u)); } catch { /* ignore */ }
}
function toPublic(u: User): PublicUser {
  return { id: u.id, email: u.email, name: u.name, addresses: u.addresses, orders: u.orders };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<PublicUser | null>(null);

  useEffect(() => {
    try {
      const id = localStorage.getItem(LS_CURRENT);
      if (!id) return;
      const u = readUsers().find((x) => x.id === id);
      if (u) setUser(toPublic(u));
    } catch { /* ignore */ }
  }, []);

  const persist = (users: User[], current: PublicUser | null) => {
    writeUsers(users);
    setUser(current);
    try {
      if (current) localStorage.setItem(LS_CURRENT, current.id);
      else localStorage.removeItem(LS_CURRENT);
    } catch { /* ignore */ }
  };

  const signup: AuthCtx["signup"] = (name, email, password) => {
    const users = readUsers();
    const e = email.trim().toLowerCase();
    if (users.find((u) => u.email === e)) return { ok: false, message: "That email is already registered" };
    const newUser: User = {
      id: `u_${Math.random().toString(36).slice(2, 10)}`,
      email: e,
      name: name.trim() || "Friend",
      passwordHash: demoHash(password),
      addresses: [],
      orders: [],
    };
    persist([...users, newUser], toPublic(newUser));
    return { ok: true, message: "Welcome to Poushtiq!" };
  };

  const login: AuthCtx["login"] = (email, password) => {
    const users = readUsers();
    const u = users.find((x) => x.email === email.trim().toLowerCase());
    if (!u || u.passwordHash !== demoHash(password)) {
      return { ok: false, message: "Incorrect email or password" };
    }
    persist(users, toPublic(u));
    return { ok: true, message: `Welcome back, ${u.name.split(" ")[0]}` };
  };

  const logout = () => persist(readUsers(), null);

  const mutateCurrent = (fn: (u: User) => User) => {
    if (!user) return;
    const users = readUsers();
    const idx = users.findIndex((x) => x.id === user.id);
    if (idx < 0) return;
    users[idx] = fn(users[idx]);
    persist(users, toPublic(users[idx]));
  };

  const addOrder = (o: Order) => mutateCurrent((u) => ({ ...u, orders: [o, ...u.orders] }));
  const addAddress: AuthCtx["addAddress"] = (a) =>
    mutateCurrent((u) => ({ ...u, addresses: [...u.addresses, { ...a, id: `a_${Math.random().toString(36).slice(2, 8)}` }] }));
  const removeAddress = (id: string) => mutateCurrent((u) => ({ ...u, addresses: u.addresses.filter((x) => x.id !== id) }));
  const updateProfile: AuthCtx["updateProfile"] = (patch) =>
    mutateCurrent((u) => ({ ...u, ...patch }));

  return (
    <Ctx.Provider value={{ user, login, signup, logout, addOrder, addAddress, removeAddress, updateProfile }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be used within AuthProvider");
  return c;
}