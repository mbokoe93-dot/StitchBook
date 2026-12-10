
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
  type DocumentData,
  type Firestore,
} from "firebase/firestore";
import type { User } from "firebase/auth";
import { getFirebaseServices } from "@/shared/config/firebase";
import type {
  Client,
  NewClientRecord,
} from "@/features/clients/data/data";
import type {
  CatalogueCategory,
  CatalogueStyle,
  NewCatalogueStyle,
} from "@/features/catalogue/data/catalogueData";
import type {
  NewOrderRecord,
  OrderRecord,
} from "@/features/orders/data/orderdata";
import type { MeasurementRecord } from "@/features/measurement/data/data";

export type PaymentStage = "Deposit" | "Balance" | "Full Payment";
export type PaymentRequestStatus = "Pending" | "Paid" | "Expired";

export interface PaymentRequest {
  id: string;
  clientId: string;
  orderId: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  styleName: string;
  paymentStage: PaymentStage;
  totalAmount: number;
  previouslyPaid: number;
  requestedAmount: number;
  remainingBalance: number;
  paymentUrl: string;
  status: PaymentRequestStatus;
  createdAt?: unknown;
}

export interface NewPaymentRequest {
  clientId: string;
  orderId: string;
  paymentStage: PaymentStage;
  requestedAmount: number;
}

export interface BusinessProfile {
  fullName: string;
  businessName: string;
  email: string;
  businessEmail: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  description: string;
}

export interface MeasurementTemplateField {
  id: string;
  name: string;
  unit: string;
}

interface AppDataContextValue {
  profile: BusinessProfile;
  clients: Client[];
  catalogueStyles: CatalogueStyle[];
  orders: OrderRecord[];
  measurements: MeasurementRecord[];
  paymentRequests: PaymentRequest[];
  measurementTemplates: MeasurementTemplateField[];
  measurementTemplatesConfigured: boolean;
  loading: boolean;
  error: string | null;
  saveBusinessProfile: (profile: BusinessProfile) => Promise<void>;
  addClient: (values: NewClientRecord) => Promise<void>;
  addCatalogueStyle: (values: NewCatalogueStyle) => Promise<void>;
  toggleCatalogueFavourite: (style: CatalogueStyle) => Promise<void>;
  addOrder: (values: NewOrderRecord) => Promise<void>;
  createPaymentRequest: (
    values: NewPaymentRequest,
  ) => Promise<PaymentRequest>;
  updatePaymentRequestStatus: (
    paymentRequestId: string,
    status: "Paid" | "Expired",
  ) => Promise<void>;
  addMeasurement: (
    clientId: string,
    gender: "Woman" | "Man",
    values: Record<string, string>,
  ) => Promise<void>;
  saveMeasurementTemplates: (
    fields: MeasurementTemplateField[],
  ) => Promise<void>;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

const emptyProfile = (user: User): BusinessProfile => ({
  fullName: user.displayName ?? "",
  businessName: "",
  email: user.email ?? "",
  businessEmail: "",
  phone: "",
  address: "",
  city: "",
  country: "",
  description: "",
});

function toClient(id: string, data: DocumentData): Client {
  const updatedAt =
    typeof data.updatedAt === "string" ? data.updatedAt : "";
  const updatedDate = updatedAt ? new Date(updatedAt) : null;
  const elapsedDays = updatedDate
    ? (Date.now() - updatedDate.getTime()) / 86_400_000
    : Number.POSITIVE_INFINITY;

  return {
    id,
    initials: String(data.initials ?? ""),
    name: String(data.name ?? ""),
    avatarBg: String(data.avatarBg ?? "#EBD9C8"),
    category: String(data.category ?? ""),
    measurementGender: data.measurementGender === "Man" ? "Man" : "Woman",
    measurementsCount: Number(data.measurementsCount ?? 0),
    lastUpdated: updatedDate
      ? elapsedDays < 1
        ? "Today"
        : elapsedDays < 2
          ? "Yesterday"
          : updatedDate.toLocaleDateString()
      : "",
    updatedAt,
    isRecent: elapsedDays < 7,
    isFavourite: data.isFavourite === true,
    hasUpcomingFitting: data.hasUpcomingFitting === true,
    fittingTask: typeof data.fittingTask === "string" ? data.fittingTask : undefined,
    fittingDay: typeof data.fittingDay === "string" ? data.fittingDay : undefined,
    isCustomClient: data.isCustomClient === true,
    phone: typeof data.phone === "string" ? data.phone : "",
    email: typeof data.email === "string" ? data.email : "",
    notes: typeof data.notes === "string" ? data.notes : "",
    sendAppointmentReminders: data.sendAppointmentReminders !== false,
  };
}

function collectionPath(userId: string, name: string): string {
  return `users/${userId}/${name}`;
}

function createInitials(fullName: string): string {
  return fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function createContextValue(
  user: User,
  db: Firestore,
  profile: BusinessProfile,
  clients: Client[],
  catalogueStyles: CatalogueStyle[],
  orders: OrderRecord[],
  measurements: MeasurementRecord[],
  paymentRequests: PaymentRequest[],
  measurementTemplates: MeasurementTemplateField[],
  measurementTemplatesConfigured: boolean,
  loading: boolean,
  error: string | null,
): AppDataContextValue {
  const saveBusinessProfile = async (nextProfile: BusinessProfile) => {
    await setDoc(
      doc(db, "users", user.uid),
      { ...nextProfile, updatedAt: serverTimestamp() },
      { merge: true },
    );
  };

  const addClient = async (values: NewClientRecord) => {
    const name = values.fullName.trim();
    const updatedAt = new Date().toISOString();
    await addDoc(collection(db, collectionPath(user.uid, "clients")), {
      name,
      initials: createInitials(name),
      avatarBg: "#EBD9C8",
      category: "Other",
      measurementGender: "Woman",
      measurementsCount: 0,
      isRecent: true,
      isFavourite: false,
      hasUpcomingFitting: false,
      isCustomClient: true,
      phone: values.phone.trim(),
      email: values.email.trim(),
      notes: values.notes.trim(),
      sendAppointmentReminders: values.sendReminders ?? true,
      updatedAt,
      createdAt: serverTimestamp(),
    });
  };

  const addCatalogueStyle = async (values: NewCatalogueStyle) => {
    const imageUrls = (values.imageUrls ?? []).filter(Boolean);
    await addDoc(collection(db, collectionPath(user.uid, "catalogue")), {
      title: values.title.trim(),
      category: values.category,
      occasion: values.category,
      imageUrl: imageUrls[0] ?? "",
      imageUrls,
      notes: values.notes?.trim() ?? "",
      isFavourite: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  };

  const toggleCatalogueFavourite = async (style: CatalogueStyle) => {
    await updateDoc(
      doc(db, collectionPath(user.uid, "catalogue"), style.id),
      { isFavourite: !style.isFavourite, updatedAt: serverTimestamp() },
    );
  };

  const addOrder = async (values: NewOrderRecord) => {
    await addDoc(collection(db, collectionPath(user.uid, "orders")), {
      ...values,
      styleName: values.styleName.trim(),
      deliveryDate: values.deliveryDate.trim(),
      notes: values.notes.trim(),
      status: "In progress",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  };

  const createPaymentRequest = async (
    values: NewPaymentRequest,
  ): Promise<PaymentRequest> => {
    const client = clients.find((item) => item.id === values.clientId);
    const order = orders.find(
      (item) => item.id === values.orderId && item.clientId === values.clientId,
    );

    if (!client) {
      throw new Error("The selected client could not be found.");
    }

    if (!order) {
      throw new Error("The selected order could not be found for this client.");
    }

    const totalAmount = Number(order.totalAmount ?? 0);
    const previouslyPaid = Number(order.amountPaid ?? 0);
    const outstandingBalance = Math.max(0, totalAmount - previouslyPaid);
    const requestedAmount = Number(values.requestedAmount);

    if (!Number.isFinite(requestedAmount) || requestedAmount <= 0) {
      throw new Error("Enter a payment amount greater than zero.");
    }

    if (requestedAmount > outstandingBalance) {
      throw new Error("The requested amount cannot exceed the outstanding balance.");
    }

    const requestRef = doc(
      collection(db, collectionPath(user.uid, "paymentRequests")),
    );

    const paymentUrl = `stitchbook://payment-request/${requestRef.id}`;
    const remainingBalance = outstandingBalance - requestedAmount;

    const paymentRequest: PaymentRequest = {
      id: requestRef.id,
      clientId: client.id,
      orderId: order.id,
      clientName: client.name,
      clientPhone: client.phone ?? "",
      clientEmail: client.email ?? "",
      styleName: order.styleName,
      paymentStage: values.paymentStage,
      totalAmount,
      previouslyPaid,
      requestedAmount,
      remainingBalance,
      paymentUrl,
      status: "Pending",
    };

    await setDoc(requestRef, {
      ...paymentRequest,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return paymentRequest;
  };

  const updatePaymentRequestStatus = async (
    paymentRequestId: string,
    status: "Paid" | "Expired",
  ) => {
    const requestRef = doc(
      db,
      collectionPath(user.uid, "paymentRequests"),
      paymentRequestId,
    );

    if (status === "Expired") {
      await updateDoc(requestRef, {
        status: "Expired",
        updatedAt: serverTimestamp(),
      });
      return;
    }

    await runTransaction(db, async (transaction) => {
      const requestSnapshot = await transaction.get(requestRef);

      if (!requestSnapshot.exists()) {
        throw new Error("This payment request could not be found.");
      }

      const requestData = requestSnapshot.data();

      if (requestData.status === "Paid") {
        return;
      }

      if (requestData.status !== "Pending") {
        throw new Error("Only pending payment requests can be marked as paid.");
      }

      const orderRef = doc(
        db,
        collectionPath(user.uid, "orders"),
        String(requestData.orderId),
      );

      const orderSnapshot = await transaction.get(orderRef);

      if (!orderSnapshot.exists()) {
        throw new Error("The linked order could not be found.");
      }

      const orderData = orderSnapshot.data();
      const totalAmount = Number(orderData.totalAmount ?? 0);
      const currentAmountPaid = Number(orderData.amountPaid ?? 0);
      const requestedAmount = Number(requestData.requestedAmount);
      const outstandingBalance = totalAmount - currentAmountPaid;

      if (
        !Number.isFinite(requestedAmount) ||
        requestedAmount <= 0 ||
        requestedAmount > outstandingBalance
      ) {
        throw new Error("This payment exceeds the order's outstanding balance.");
      }

      transaction.update(orderRef, {
        amountPaid: currentAmountPaid + requestedAmount,
        updatedAt: serverTimestamp(),
      });

      transaction.update(requestRef, {
        status: "Paid",
        paidAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });
  };

  const addMeasurement = async (
    clientId: string,
    gender: "Woman" | "Man",
    values: Record<string, string>,
  ) => {
    const batch = writeBatch(db);
    const clientRef = doc(db, collectionPath(user.uid, "clients"), clientId);
    const measurementRef = doc(collection(db, collectionPath(user.uid, "measurements")));
    batch.set(measurementRef, {
      clientId,
      gender,
      values,
      recordedAt: new Date().toISOString(),
      createdAt: serverTimestamp(),
    });
    batch.update(clientRef, {
      measurementsCount: (clients.find((client) => client.id === clientId)?.measurementsCount ?? 0) + 1,
      updatedAt: new Date().toISOString(),
    });
    await batch.commit();
  };

  const saveMeasurementTemplates = async (
    fields: MeasurementTemplateField[],
  ) => {
    await setDoc(
      doc(db, collectionPath(user.uid, "settings"), "measurementTemplates"),
      { fields, updatedAt: serverTimestamp() },
    );
  };

  return {
    profile,
    clients,
    catalogueStyles,
    orders,
    measurements,
    paymentRequests,
    measurementTemplates,
    measurementTemplatesConfigured,
    loading,
    error,
    saveBusinessProfile,
    addClient,
    addCatalogueStyle,
    toggleCatalogueFavourite,
    addOrder,
    createPaymentRequest,
    updatePaymentRequestStatus,
    addMeasurement,
    saveMeasurementTemplates,
  };
}

export function AppDataProvider({
  user,
  children,
}: {
  user: User;
  children: React.ReactNode;
}): React.JSX.Element {
  const db = useMemo(() => getFirebaseServices().db, []);
  const [profile, setProfile] = useState<BusinessProfile>(() => emptyProfile(user));
  const [clients, setClients] = useState<Client[]>([]);
  const [catalogueStyles, setCatalogueStyles] = useState<CatalogueStyle[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [measurements, setMeasurements] = useState<MeasurementRecord[]>([]);
  const [paymentRequests, setPaymentRequests] = useState<PaymentRequest[]>([]);
  const [measurementTemplates, setMeasurementTemplates] = useState<
    MeasurementTemplateField[]
  >([]);
  const [measurementTemplatesConfigured, setMeasurementTemplatesConfigured] =
    useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const firestore = db;

    const expected = new Set([
      "profile",
      "clients",
      "catalogue",
      "orders",
      "measurements",
      "payments",
      "settings",
    ]);
    const ready = new Set<string>();
    const markReady = (key: string) => {
      ready.add(key);
      if (ready.size === expected.size) setLoading(false);
    };
    const fail = (key: string, listenerError: Error) => {
      setError(listenerError.message);
      markReady(key);
    };
    const unsubs = [
      onSnapshot(
        doc(firestore, "users", user.uid),
        (snapshot) => {
          if (snapshot.exists()) {
            const data = snapshot.data();
            setProfile({
              fullName: String(data.fullName ?? user.displayName ?? ""),
              businessName: String(data.businessName ?? ""),
              email: String(data.email ?? user.email ?? ""),
              businessEmail: String(data.businessEmail ?? ""),
              phone: String(data.phone ?? ""),
              address: String(data.address ?? ""),
              city: String(data.city ?? ""),
              country: String(data.country ?? ""),
              description: String(data.description ?? ""),
            });
          }
          markReady("profile");
        },
        (listenerError) => fail("profile", listenerError),
      ),
      onSnapshot(
        collection(firestore, collectionPath(user.uid, "clients")),
        (snapshot) => {
          setClients(snapshot.docs.map((item) => toClient(item.id, item.data())));
          markReady("clients");
        },
        (listenerError) => fail("clients", listenerError),
      ),
      onSnapshot(
        collection(firestore, collectionPath(user.uid, "catalogue")),
        (snapshot) => {
          setCatalogueStyles(
            snapshot.docs.map((item) => ({
              id: item.id,
              title: String(item.data().title ?? ""),
              category: (item.data().category ?? "Other") as CatalogueCategory,
              occasion: String(item.data().occasion ?? ""),
              imageUrl: String(item.data().imageUrl ?? ""),
              imageUrls: Array.isArray(item.data().imageUrls)
                ? item.data().imageUrls.filter((url: unknown): url is string => typeof url === "string")
                : [],
              notes: String(item.data().notes ?? ""),
              isFavourite: item.data().isFavourite === true,
            })),
          );
          markReady("catalogue");
        },
        (listenerError) => fail("catalogue", listenerError),
      ),
      onSnapshot(
        collection(firestore, collectionPath(user.uid, "orders")),
        (snapshot) => {
          setOrders(
            snapshot.docs.map((item) => ({
              id: item.id,
              ...item.data(),
            })) as OrderRecord[],
          );
          markReady("orders");
        },
        (listenerError) => fail("orders", listenerError),
      ),
      onSnapshot(
        collection(firestore, collectionPath(user.uid, "measurements")),
        (snapshot) => {
          setMeasurements(
            snapshot.docs.map((item) => ({
              id: item.id,
              ...item.data(),
            })) as MeasurementRecord[],
          );
          markReady("measurements");
        },
        (listenerError) => fail("measurements", listenerError),
      ),
      onSnapshot(
        collection(firestore, collectionPath(user.uid, "paymentRequests")),
        (snapshot) => {
          setPaymentRequests(
            snapshot.docs.map((item) => ({
              id: item.id,
              ...item.data(),
            })) as PaymentRequest[],
          );
          markReady("payments");
        },
        (listenerError) => fail("payments", listenerError),
      ),
      onSnapshot(
        doc(firestore, collectionPath(user.uid, "settings"), "measurementTemplates"),
        (snapshot) => {
          const fields = snapshot.data()?.fields;
          setMeasurementTemplatesConfigured(snapshot.exists());
          setMeasurementTemplates(
            Array.isArray(fields)
              ? fields.filter(
                  (field: unknown): field is MeasurementTemplateField =>
                    typeof field === "object" &&
                    field !== null &&
                    "id" in field &&
                    "name" in field &&
                    "unit" in field,
                )
              : [],
          );
          markReady("settings");
        },
        (listenerError) => fail("settings", listenerError),
      ),
    ];

    return () => unsubs.forEach((unsubscribe) => unsubscribe());
  }, [db, user]);

  const value = useMemo(
    () =>
      createContextValue(
        user,
        db,
        profile,
        clients,
        catalogueStyles,
        orders,
        measurements,
        paymentRequests,
        measurementTemplates,
        measurementTemplatesConfigured,
        loading,
        error,
      ),
    [
      user,
      db,
      profile,
      clients,
      catalogueStyles,
      orders,
      measurements,
      paymentRequests,
      measurementTemplates,
      measurementTemplatesConfigured,
      loading,
      error,
    ],
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData(): AppDataContextValue {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error("useAppData must be used within AppDataProvider.");
  }
  return context;
}
