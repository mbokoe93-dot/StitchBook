
import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Linking,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import * as Clipboard from "expo-clipboard";
import {
  useAppData,
  type PaymentStage,
} from "@/shared/data/AppDataContext";

const COLORS = {
  background: "#F8F3EF",
  surface: "#FFFFFF",
  primary: "#762433",
  text: "#302522",
  muted: "#8C7C76",
  border: "#E9DED8",
  green: "#287A51",
  lightGreen: "#EAF5EE",
};

const money = (amount: number) =>
  `₦${amount.toLocaleString("en-NG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export default function PaymentLinkScreen(): React.JSX.Element {
  const { clientId, orderId } = useLocalSearchParams<{
    clientId: string;
    orderId: string;
  }>();

  const {
    clients,
    orders,
    paymentRequests,
    createPaymentRequest,
    updatePaymentRequestStatus,
  } = useAppData();

  const client = clients.find((item) => item.id === clientId);

  const order = orders.find(
    (item) => item.id === orderId && item.clientId === clientId,
  );

  const totalAmount = Number(order?.totalAmount ?? 0);
  const previouslyPaid = Number(order?.amountPaid ?? 0);

  const outstandingBalance = Math.max(
    0,
    totalAmount - previouslyPaid,
  );

  const [stage, setStage] = useState<PaymentStage>("Deposit");
  const [amount, setAmount] = useState("");
  const [createdLink, setCreatedLink] = useState("");
  const [creating, setCreating] = useState(false);

  const orderRequests = useMemo(
    () =>
      paymentRequests
        .filter(
          (item) =>
            item.clientId === clientId && item.orderId === orderId,
        )
        .sort((a, b) => {
          const dateA =
            typeof a.createdAt === "object" &&
            a.createdAt !== null &&
            "seconds" in a.createdAt
              ? Number(a.createdAt.seconds)
              : 0;

          const dateB =
            typeof b.createdAt === "object" &&
            b.createdAt !== null &&
            "seconds" in b.createdAt
              ? Number(b.createdAt.seconds)
              : 0;

          return dateB - dateA;
        }),
    [paymentRequests, clientId, orderId],
  );

  useEffect(() => {
    if (stage === "Deposit") {
      setAmount("");
    } else {
      setAmount(String(outstandingBalance));
    }
  }, [stage, outstandingBalance]);

  const requestedAmount = Number(amount.replace(/,/g, ""));
  const remainingBalance = outstandingBalance - requestedAmount;

  const validAmount =
    Number.isFinite(requestedAmount) &&
    requestedAmount > 0 &&
    requestedAmount <= outstandingBalance;

  // Update a payment request's status.
  const handleUpdateRequestStatus = (
    requestId: string,
    status: "Paid" | "Expired",
  ) => {
    Alert.alert(
      status === "Paid" ? "Confirm payment received" : "Expire payment request",
      status === "Paid"
        ? "Have you confirmed that this payment has actually been received?"
        : "Are you sure you want to expire this payment request?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Confirm",
          onPress: async () => {
            try {
              await updatePaymentRequestStatus(requestId, status);

              Alert.alert(
                "Success",
                status === "Paid"
                  ? "Payment recorded successfully. The order balance has been updated."
                  : "Payment request expired successfully.",
              );
            } catch (error) {
              Alert.alert(
                "Update failed",
                error instanceof Error
                  ? error.message
                  : "Unable to update payment status. Please try again.",
              );
            }
          },
        },
      ],
    );
  };

  const handleCreatePaymentLink = async () => {
    if (!client || !order) {
      Alert.alert(
        "Information unavailable",
        "The selected client or order could not be found.",
      );
      return;
    }

    if (totalAmount <= 0) {
      Alert.alert(
        "Order amount missing",
        "Please make sure this order has a valid total amount.",
      );
      return;
    }

    if (!validAmount) {
      Alert.alert(
        "Invalid amount",
        "Enter an amount greater than zero that does not exceed the outstanding balance.",
      );
      return;
    }

    try {
      setCreating(true);

      const request = await createPaymentRequest({
        clientId: client.id,
        orderId: order.id,
        paymentStage: stage,
        requestedAmount,
      });

      setCreatedLink(request.paymentUrl);

      Alert.alert(
        "Payment request created",
        "Your payment request has been saved successfully.",
      );
    } catch (error) {
      Alert.alert(
        "Unable to create request",
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setCreating(false);
    }
  };

  const getMessage = (paymentUrl: string) => {
    return `Hello ${client?.name ?? ""},

Payment request for your ${order?.styleName ?? "garment order"}.

Payment type: ${stage}
Requested amount: ${money(requestedAmount)}
Remaining balance: ${money(remainingBalance)}

Payment request reference:
${paymentUrl}

Thank you.`;
  };

  const copyLink = async () => {
    if (!createdLink) return;

    try {
      await Clipboard.setStringAsync(createdLink);
      Alert.alert("Copied", "Payment request link copied.");
    } catch {
      Alert.alert("Copy failed", "Unable to copy the payment reference.");
    }
  };

  const shareLink = async () => {
    if (!createdLink) return;

    await Share.share({
      message: getMessage(createdLink),
    });
  };

  const shareWhatsApp = async () => {
    if (!createdLink || !client?.phone) {
      Alert.alert(
        "Phone number unavailable",
        "This client has no saved phone number.",
      );
      return;
    }

    const phone = client.phone.replace(/[^\d+]/g, "");
    const url = `https://wa.me/${phone.replace("+", "")}?text=${encodeURIComponent(
      getMessage(createdLink),
    )}`;

    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert(
        "Unable to open WhatsApp",
        "Please try sharing the link manually.",
      );
    }
  };

  const shareSMS = async () => {
    if (!createdLink || !client?.phone) {
      Alert.alert(
        "Phone number unavailable",
        "This client has no saved phone number.",
      );
      return;
    }

    const url = `sms:${client.phone}?body=${encodeURIComponent(
      getMessage(createdLink),
    )}`;

    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert("Unable to open messages", "Please try again.");
    }
  };

  const shareEmail = async () => {
    if (!createdLink || !client?.email) {
      Alert.alert(
        "Email unavailable",
        "This client has no saved email address.",
      );
      return;
    }

    const subject = encodeURIComponent("StitchBook Payment Request");
    const body = encodeURIComponent(getMessage(createdLink));

    try {
      await Linking.openURL(
        `mailto:${client.email}?subject=${subject}&body=${body}`,
      );
    } catch {
      Alert.alert("Unable to open email", "Please try again.");
    }
  };

  if (!client || !order) {
    return (
      <View style={styles.center}>
        <Text style={styles.heading}>Payment request</Text>

        <Text style={styles.muted}>
          The selected client or order could not be found.
        </Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.back()}
        >
          <Text style={styles.primaryButtonText}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>‹  Back to Orders</Text>
        </TouchableOpacity>

        <Text style={styles.heading}>Create Payment Link</Text>

        <Text style={styles.subtitle}>
          Request and track payments for this garment order.
        </Text>

        {/* Client information */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Client information</Text>

          <Text style={styles.clientName}>{client.name}</Text>

          <Text style={styles.detail}>
            {client.phone || "No phone number saved"}
          </Text>

          <Text style={styles.detail}>
            {client.email || "No email saved"}
          </Text>
        </View>

        {/* Garment order */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Garment order</Text>

          <Text style={styles.clientName}>{order.styleName}</Text>

          <View style={styles.amountRow}>
            <Text style={styles.detail}>Total order amount</Text>
            <Text style={styles.amountValue}>
              {money(totalAmount)}
            </Text>
          </View>

          <View style={styles.amountRow}>
            <Text style={styles.detail}>Previously paid</Text>
            <Text style={styles.amountValue}>
              {money(previouslyPaid)}
            </Text>
          </View>

          <View style={styles.balanceBox}>
            <Text style={styles.balanceLabel}>
              Outstanding balance
            </Text>

            <Text style={styles.balanceValue}>
              {money(outstandingBalance)}
            </Text>
          </View>
        </View>

        {/* Payment details */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Payment details</Text>

          <Text style={styles.fieldLabel}>Payment stage</Text>

          <View style={styles.stageContainer}>
            {(
              ["Deposit", "Balance", "Full Payment"] as PaymentStage[]
            ).map((item) => (
              <TouchableOpacity
                key={item}
                onPress={() => setStage(item)}
                style={[
                  styles.stageButton,
                  stage === item && styles.stageSelected,
                ]}
              >
                <Text
                  style={[
                    styles.stageText,
                    stage === item && styles.stageTextSelected,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.fieldLabel}>
            Amount to request (₦)
          </Text>

          <TextInput
            style={styles.input}
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
            placeholder="Enter payment amount"
            placeholderTextColor={COLORS.muted}
          />

          <View style={styles.amountRow}>
            <Text style={styles.detail}>
              Remaining after this request
            </Text>

            <Text
              style={[
                styles.amountValue,
                {
                  color:
                    remainingBalance < 0
                      ? "#C0392B"
                      : COLORS.green,
                },
              ]}
            >
              {money(Math.max(0, remainingBalance))}
            </Text>
          </View>

          <TouchableOpacity
            style={[
              styles.primaryButton,
              (!validAmount ||
                creating ||
                outstandingBalance <= 0) &&
                styles.disabledButton,
            ]}
            onPress={handleCreatePaymentLink}
            disabled={
              !validAmount ||
              creating ||
              outstandingBalance <= 0
            }
          >
            <Text style={styles.primaryButtonText}>
              {creating ? "Creating..." : "Generate Payment Link"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Payment link preview */}
        {createdLink ? (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>
              Payment link preview
            </Text>

            <View style={styles.linkBox}>
              <Text selectable style={styles.linkText}>
                {createdLink}
              </Text>
            </View>

            <Text style={styles.notice}>
              This is an internal StitchBook payment request
              reference. It does not collect money yet. A payment
              gateway must be integrated before clients can pay
              through a live online /checkout.
            </Text>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={copyLink}
            >
              <Text style={styles.secondaryButtonText}>
                Copy Payment Link
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={shareLink}
            >
              <Text style={styles.primaryButtonText}>
                Share Payment Request
              </Text>
            </TouchableOpacity>

            <View style={styles.shareRow}>
              <TouchableOpacity
                style={styles.shareButton}
                onPress={shareWhatsApp}
              >
                <Text style={styles.shareText}>WhatsApp</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.shareButton}
                onPress={shareSMS}
              >
                <Text style={styles.shareText}>SMS</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.shareButton}
                onPress={shareEmail}
              >
                <Text style={styles.shareText}>Email</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : null}

        {/* Payment request history */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Payment request history
          </Text>

          {orderRequests.length === 0 ? (
            <Text style={styles.muted}>
              No payment requests have been created for this order yet.
            </Text>
          ) : (
            orderRequests.map((request) => (
              <View key={request.id} style={styles.historyItem}>
                <View style={styles.historyTop}>
                  <Text style={styles.clientName}>
                    {request.paymentStage}
                  </Text>

                  <Text
                    style={[
                      styles.status,
                      request.status === "Paid"
                        ? styles.paidStatus
                        : request.status === "Expired"
                          ? styles.expiredStatus
                          : styles.pendingStatus,
                    ]}
                  >
                    {request.status}
                  </Text>
                </View>

                <Text style={styles.amountValue}>
                  {money(request.requestedAmount)}
                </Text>

                <Text style={styles.detail}>
                  Remaining: {money(request.remainingBalance)}
                </Text>

                {/* Status actions are available only for Pending requests */}
                {request.status === "Pending" && (
                  <View style={styles.statusActions}>
                    <TouchableOpacity
                      style={styles.markPaidButton}
                      onPress={() =>
                        handleUpdateRequestStatus(
                          request.id,
                          "Paid",
                        )
                      }
                    >
                      <Text style={styles.markPaidText}>
                        Mark as Paid
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.expireButton}
                      onPress={() =>
                        handleUpdateRequestStatus(
                          request.id,
                          "Expired",
                        )
                      }
                    >
                      <Text style={styles.expireText}>
                        Expire Request
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 20,
    paddingBottom: 45,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
    padding: 24,
    gap: 12,
  },
  backButton: {
    marginBottom: 20,
  },
  backText: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: "600",
  },
  heading: {
    fontSize: 26,
    fontWeight: "800",
    color: COLORS.text,
  },
  subtitle: {
    color: COLORS.muted,
    fontSize: 14,
    marginTop: 7,
    marginBottom: 22,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 17,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 14,
  },
  clientName: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 5,
  },
  detail: {
    fontSize: 13,
    color: COLORS.muted,
    marginVertical: 4,
  },
  amountRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
    gap: 10,
  },
  amountValue: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text,
  },
  balanceBox: {
    backgroundColor: COLORS.lightGreen,
    padding: 15,
    borderRadius: 12,
    marginTop: 16,
  },
  balanceLabel: {
    color: COLORS.green,
    fontSize: 13,
    fontWeight: "600",
  },
  balanceValue: {
    color: COLORS.green,
    fontSize: 23,
    fontWeight: "800",
    marginTop: 5,
  },
  fieldLabel: {
    color: COLORS.text,
    fontWeight: "600",
    fontSize: 13,
    marginBottom: 9,
    marginTop: 10,
  },
  stageContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 12,
  },
  stageButton: {
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 9,
  },
  stageSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  stageText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "600",
  },
  stageTextSelected: {
    color: "#FFFFFF",
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 11,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 16,
    color: COLORS.text,
    backgroundColor: "#FFFEFD",
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 15,
    borderRadius: 11,
    alignItems: "center",
    marginTop: 16,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  disabledButton: {
    opacity: 0.45,
  },
  linkBox: {
    backgroundColor: COLORS.background,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 13,
  },
  linkText: {
    color: COLORS.primary,
    fontSize: 13,
  },
  notice: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 12,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 11,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 15,
  },
  secondaryButtonText: {
    color: COLORS.primary,
    fontWeight: "700",
  },
  shareRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 10,
  },
  shareButton: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderRadius: 9,
    paddingVertical: 12,
    alignItems: "center",
  },
  shareText: {
    color: COLORS.primary,
    fontWeight: "700",
    fontSize: 12,
  },
  historyItem: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingVertical: 13,
  },
  historyTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  status: {
    fontSize: 11,
    fontWeight: "700",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 20,
    overflow: "hidden",
  },
  paidStatus: {
    color: COLORS.green,
    backgroundColor: COLORS.lightGreen,
  },
  pendingStatus: {
    color: "#986515",
    backgroundColor: "#FFF3D9",
  },
  expiredStatus: {
    color: "#A13B36",
    backgroundColor: "#FBE9E7",
  },
  statusActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 12,
  },
  markPaidButton: {
    flex: 1,
    backgroundColor: COLORS.lightGreen,
    paddingVertical: 11,
    borderRadius: 9,
    alignItems: "center",
  },
  markPaidText: {
    color: COLORS.green,
    fontWeight: "700",
    fontSize: 12,
  },
  expireButton: {
    flex: 1,
    backgroundColor: "#FBE9E7",
    paddingVertical: 11,
    borderRadius: 9,
    alignItems: "center",
  },
  expireText: {
    color: "#A13B36",
    fontWeight: "700",
    fontSize: 12,
  },
  muted: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 20,
  },
});
