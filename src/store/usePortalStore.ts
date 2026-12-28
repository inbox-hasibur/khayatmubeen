"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem, Measurements } from "./useStore";

export type UserRole = "customer" | "tailor" | "admin";
export type TailorStatus = "approved" | "pending" | "rejected";
export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "In Stitching"
  | "Ready"
  | "Shipped"
  | "Delivered";

export interface PortalUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  phone: string;
  address: string;
  city: string;
  country: string;
  approved: boolean;
  tailorStatus?: TailorStatus;
  specialty?: string;
  savedMeasurements?: Measurements;
  measurementUnit?: "in" | "cm";
  createdAt: string;
}

export interface OrderUpdateRequest {
  id: string;
  requestedAt: string;
  message: string;
  status: "pending" | "approved" | "rejected";
  tailorNote?: string;
}

export interface PortalOrder {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  shippingAddress: string;
  countryCode: string;
  items: CartItem[];
  totalOMR: number;
  status: OrderStatus;
  assignedTailorId?: string;
  assignedTailorName?: string;
  notes?: string;
  createdAt: string;
  updateRequests: OrderUpdateRequest[];
}

export interface LedgerEntry {
  id: string;
  date: string;
  type: "income" | "expense";
  category: string;
  description: string;
  amountOMR: number;
}

const SEED_USERS: PortalUser[] = [
  {
    id: "usr-admin",
    name: "Mobin Atelier Owner",
    email: "admin@mobintailor.om",
    password: "admin123",
    role: "admin",
    phone: "+968 9956 8238",
    address: "Aqar, Shinas, Oman",
    city: "Shinas",
    country: "Oman",
    approved: true,
    createdAt: "2024-01-01T00:00:00.000Z",
  },
  {
    id: "usr-tailor-1",
    name: "Master Tailor Salim",
    email: "tailor@mobintailor.om",
    password: "tailor123",
    role: "tailor",
    phone: "+968 9234 5678",
    address: "Mobin Main Atelier, Aqar, Shinas",
    city: "Shinas",
    country: "Oman",
    approved: true,
    tailorStatus: "approved",
    specialty: "Omani Official & Abboodi Bahraini Cuts",
    createdAt: "2025-02-12T00:00:00.000Z",
  },
  {
    id: "usr-tailor-pending",
    name: "Ustadh Tariq Al Balushi",
    email: "tariq.tailor@mobintailor.om",
    password: "tailor123",
    role: "tailor",
    phone: "+968 9345 6789",
    address: "Aqar, Shinas, Al Batinah North",
    city: "Shinas",
    country: "Oman",
    approved: false,
    tailorStatus: "pending",
    specialty: "Kuwaiti Shirt Collar & Saudi Cuts",
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: "usr-customer-1",
    name: "Ahmed Al Lawati",
    email: "customer@mobintailor.om",
    password: "customer123",
    role: "customer",
    phone: "+968 9456 7890",
    address: "Aqar, Shinas, Oman",
    city: "Shinas",
    country: "Oman",
    approved: true,
    measurementUnit: "in",
    savedMeasurements: {
      length: "58",
      chest: "24",
      waist: "23",
      shoulder: "18.5",
      sleeve: "25",
      neck: "16",
      cuff: "9",
      bottomWidth: "28",
    },
    createdAt: "2025-06-05T00:00:00.000Z",
  },
];

const SEED_ORDERS: PortalOrder[] = [
  {
    id: "ord-1001",
    orderNumber: "MBN-1001",
    customerId: "usr-customer-1",
    customerName: "Ahmed Al Lawati",
    customerPhone: "+968 9456 7890",
    customerEmail: "customer@mobintailor.om",
    shippingAddress: "Aqar, Shinas, Oman",
    countryCode: "OM",
    items: [
      {
        id: "seed-item-1",
        type: "custom-3d",
        nameEn: "Bespoke Omani Classic Dishdasha",
        nameAr: "تفصيل خاص — الدشداشة العُمانية الكلاسيكية",
        image: "/images/style-omani.jpg",
        unitPriceOMR: 11,
        quantity: 2,
        sizeLabel: "Custom (in)",
        colorHex: "#FAF9F6",
        detailsSummary: [
          "Omani Classic",
          "Toyobo 135GSM",
          "Furakha: Burgundy",
          "L:58 C:24 in",
        ],
      },
    ],
    totalOMR: 22,
    status: "In Stitching",
    assignedTailorId: "usr-tailor-1",
    assignedTailorName: "Master Tailor Salim",
    notes: "Please keep Sanjaf stitching crisp and narrow for Eid.",
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    updateRequests: [
      {
        id: "req-1",
        requestedAt: new Date(Date.now() - 3600000 * 5).toISOString(),
        message: "Please increase sleeve length by 0.5 inch (from 25 to 25.5 in).",
        status: "pending",
      },
    ],
  },
  {
    id: "ord-1002",
    orderNumber: "MBN-1002",
    customerId: "usr-customer-1",
    customerName: "Ahmed Al Lawati",
    customerPhone: "+968 9456 7890",
    customerEmail: "customer@mobintailor.om",
    shippingAddress: "Aqar, Shinas, Oman",
    countryCode: "OM",
    items: [
      {
        id: "seed-item-2",
        type: "custom-3d",
        nameEn: "Bespoke Abboodi / Bahraini Heritage Thobe",
        nameAr: "تفصيل خاص — الثوب البحريني (عبودي)",
        image: "/images/style-bahraini.jpg",
        unitPriceOMR: 10.5,
        quantity: 1,
        sizeLabel: "Size L",
        colorHex: "#F6F2E8",
        detailsSummary: [
          "Abboodi / Bahraini",
          "Gap: Sharp Box",
          "Cuff: Simple Open",
          "Toyobo 135GSM",
        ],
      },
    ],
    totalOMR: 10.5,
    status: "Pending",
    assignedTailorId: "usr-tailor-1",
    assignedTailorName: "Master Tailor Salim",
    notes: "Sharp square collar opening requested.",
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    updateRequests: [],
  },
  {
    id: "ord-1003",
    orderNumber: "MBN-1003",
    customerId: "usr-customer-ext",
    customerName: "Khalid Al Qahtani",
    customerPhone: "+974 5512 3456",
    customerEmail: "khalid@doha-example.qa",
    shippingAddress: "West Bay, Doha, Qatar",
    countryCode: "QA",
    items: [
      {
        id: "seed-item-3",
        type: "ready-made",
        nameEn: "Doha Stiff-Collar Qatari Thobe",
        nameAr: "ثوب قطري بياقة مطوية رسمية",
        image: "/images/style-qatari.jpg",
        unitPriceOMR: 14,
        quantity: 3,
        sizeLabel: "58",
        colorHex: "#FFFFFF",
      },
    ],
    totalOMR: 42,
    status: "Delivered",
    assignedTailorId: "usr-tailor-1",
    assignedTailorName: "Master Tailor Salim",
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
    updateRequests: [],
  },
];

const SEED_LEDGER: LedgerEntry[] = [
  {
    id: "led-1",
    date: new Date(Date.now() - 86400000 * 10).toISOString().slice(0, 10),
    type: "income",
    category: "Orders",
    description: "Order MBN-1003 (3× Qatari Thobe — Doha)",
    amountOMR: 42,
  },
  {
    id: "led-2",
    date: new Date(Date.now() - 86400000 * 6).toISOString().slice(0, 10),
    type: "expense",
    category: "Fabric Stock",
    description: "Japanese Toyobo cotton bolt restock (Aqar, Shinas)",
    amountOMR: 18,
  },
  {
    id: "led-3",
    date: new Date(Date.now() - 86400000 * 3).toISOString().slice(0, 10),
    type: "income",
    category: "Orders",
    description: "Order MBN-1001 (2× Omani Classic Dishdasha)",
    amountOMR: 22,
  },
  {
    id: "led-4",
    date: new Date(Date.now() - 86400000 * 2).toISOString().slice(0, 10),
    type: "expense",
    category: "Trim & Thread",
    description: "Silk Furakha threads & mother-of-pearl buttons",
    amountOMR: 6.5,
  },
  {
    id: "led-5",
    date: new Date().toISOString().slice(0, 10),
    type: "income",
    category: "Orders",
    description: "Order MBN-1002 (1× Abboodi Sharp Box)",
    amountOMR: 10.5,
  },
];

interface PortalState {
  users: PortalUser[];
  currentUserId: string | null;
  orders: PortalOrder[];
  ledger: LedgerEntry[];

  login: (email: string, password: string) => { ok: boolean; error?: string; user?: PortalUser };
  googleSignIn: (email?: string, name?: string) => PortalUser;
  registerCustomer: (data: {
    name: string;
    email: string;
    password: string;
    phone: string;
  }) => { ok: boolean; error?: string; user?: PortalUser };
  registerTailor: (data: {
    name: string;
    email: string;
    password: string;
    phone: string;
    specialty: string;
  }) => { ok: boolean; error?: string; user?: PortalUser };
  logout: () => void;

  updateProfile: (patch: Partial<PortalUser>) => void;
  setTailorApproval: (tailorId: string, status: TailorStatus) => void;

  createOrder: (data: {
    items: CartItem[];
    totalOMR: number;
    countryCode: string;
    shippingAddress: string;
    phone: string;
    notes?: string;
  }) => PortalOrder;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  assignTailor: (orderId: string, tailorId: string) => void;
  editOrderDirectly: (orderId: string, patch: { notes?: string; shippingAddress?: string; customerPhone?: string }) => void;
  submitUpdateRequest: (orderId: string, message: string) => void;
  resolveUpdateRequest: (
    orderId: string,
    requestId: string,
    decision: "approved" | "rejected",
    tailorNote?: string
  ) => void;

  addLedgerEntry: (entry: Omit<LedgerEntry, "id">) => void;
  removeLedgerEntry: (id: string) => void;
}

export const usePortalStore = create<PortalState>()(
  persist(
    (set, get) => ({
      users: SEED_USERS,
      currentUserId: null,
      orders: SEED_ORDERS,
      ledger: SEED_LEDGER,

      login: (email, password) => {
        const cleanEmail = email.trim().toLowerCase();
        const found = get().users.find(
          (u) => u.email.toLowerCase() === cleanEmail && u.password === password
        );
        if (!found) {
          return { ok: false, error: "Invalid email or password." };
        }
        set({ currentUserId: found.id });
        return { ok: true, user: found };
      },

      googleSignIn: (email = "google.customer@mobintailor.om", name = "Guest Google Client") => {
        const clean = email.trim().toLowerCase();
        const existing = get().users.find((u) => u.email.toLowerCase() === clean);
        if (existing) {
          set({ currentUserId: existing.id });
          return existing;
        }
        const newUser: PortalUser = {
          id: `usr-${Date.now()}`,
          name,
          email: clean,
          password: "google-oauth-session",
          role: "customer",
          phone: "",
          address: "",
          city: "Shinas",
          country: "Oman",
          approved: true,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ users: [...s.users, newUser], currentUserId: newUser.id }));
        return newUser;
      },

      registerCustomer: ({ name, email, password, phone }) => {
        const cleanEmail = email.trim().toLowerCase();
        if (get().users.some((u) => u.email.toLowerCase() === cleanEmail)) {
          return { ok: false, error: "An account with this email already exists." };
        }
        const user: PortalUser = {
          id: `usr-${Date.now()}`,
          name: name.trim(),
          email: cleanEmail,
          password,
          role: "customer",
          phone: phone.trim(),
          address: "",
          city: "Shinas",
          country: "Oman",
          approved: true, // Instant customer access — no approval required
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ users: [...s.users, user], currentUserId: user.id }));
        return { ok: true, user };
      },

      registerTailor: ({ name, email, password, phone, specialty }) => {
        const cleanEmail = email.trim().toLowerCase();
        if (get().users.some((u) => u.email.toLowerCase() === cleanEmail)) {
          return { ok: false, error: "An account with this email already exists." };
        }
        const user: PortalUser = {
          id: `usr-tailor-${Date.now()}`,
          name: name.trim(),
          email: cleanEmail,
          password,
          role: "tailor",
          phone: phone.trim(),
          address: "Aqar, Shinas, Oman",
          city: "Shinas",
          country: "Oman",
          approved: false, // Pending until Admin approves!
          tailorStatus: "pending",
          specialty: specialty.trim() || "GCC Bespoke Tailoring",
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ users: [...s.users, user], currentUserId: user.id }));
        return { ok: true, user };
      },

      logout: () => set({ currentUserId: null }),

      updateProfile: (patch) =>
        set((s) => {
          if (!s.currentUserId) return s;
          return {
            users: s.users.map((u) =>
              u.id === s.currentUserId ? { ...u, ...patch } : u
            ),
          };
        }),

      setTailorApproval: (tailorId, status) =>
        set((s) => ({
          users: s.users.map((u) =>
            u.id === tailorId
              ? { ...u, approved: status === "approved", tailorStatus: status }
              : u
          ),
        })),

      createOrder: ({ items, totalOMR, countryCode, shippingAddress, phone, notes }) => {
        const s = get();
        const user = s.users.find((u) => u.id === s.currentUserId);
        const approvedTailor = s.users.find((u) => u.role === "tailor" && u.approved);
        const num = 1004 + s.orders.length;
        const order: PortalOrder = {
          id: `ord-${Date.now()}`,
          orderNumber: `MBN-${num}`,
          customerId: user?.id ?? "guest",
          customerName: user?.name ?? "Customer",
          customerPhone: phone || user?.phone || "",
          customerEmail: user?.email ?? "",
          shippingAddress: shippingAddress || user?.address || "Aqar, Shinas, Oman",
          countryCode,
          items,
          totalOMR,
          status: "Pending",
          assignedTailorId: approvedTailor?.id,
          assignedTailorName: approvedTailor?.name,
          notes,
          createdAt: new Date().toISOString(),
          updateRequests: [],
        };

        const ledgerItem: LedgerEntry = {
          id: `led-${Date.now()}`,
          date: new Date().toISOString().slice(0, 10),
          type: "income",
          category: "Orders",
          description: `Order ${order.orderNumber} (${items.length} item${items.length > 1 ? "s" : ""})`,
          amountOMR: totalOMR,
        };

        set((state) => ({
          orders: [order, ...state.orders],
          ledger: [ledgerItem, ...state.ledger],
        }));

        return order;
      },

      updateOrderStatus: (orderId, status) =>
        set((s) => ({
          orders: s.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
        })),

      assignTailor: (orderId, tailorId) =>
        set((s) => {
          const tailor = s.users.find((u) => u.id === tailorId);
          return {
            orders: s.orders.map((o) =>
              o.id === orderId
                ? { ...o, assignedTailorId: tailor?.id, assignedTailorName: tailor?.name }
                : o
            ),
          };
        }),

      editOrderDirectly: (orderId, patch) =>
        set((s) => ({
          orders: s.orders.map((o) => (o.id === orderId ? { ...o, ...patch } : o)),
        })),

      submitUpdateRequest: (orderId, message) =>
        set((s) => ({
          orders: s.orders.map((o) =>
            o.id === orderId
              ? {
                  ...o,
                  updateRequests: [
                    ...o.updateRequests,
                    {
                      id: `req-${Date.now()}`,
                      requestedAt: new Date().toISOString(),
                      message: message.trim(),
                      status: "pending",
                    },
                  ],
                }
              : o
          ),
        })),

      resolveUpdateRequest: (orderId, requestId, decision, tailorNote) =>
        set((s) => ({
          orders: s.orders.map((o) =>
            o.id === orderId
              ? {
                  ...o,
                  updateRequests: o.updateRequests.map((r) =>
                    r.id === requestId ? { ...r, status: decision, tailorNote } : r
                  ),
                }
              : o
          ),
        })),

      addLedgerEntry: (entry) =>
        set((s) => ({
          ledger: [{ ...entry, id: `led-${Date.now()}` }, ...s.ledger],
        })),

      removeLedgerEntry: (id) =>
        set((s) => ({
          ledger: s.ledger.filter((l) => l.id !== id),
        })),
    }),
    {
      name: "mobin-portal-store-v1",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
