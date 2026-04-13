import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  ExternalLink,
  LayoutDashboard,
  Lock,
  Pencil,
  Plus,
  Star,
  Trash2,
  Trophy,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { ListingForm } from "../components/ListingForm";
import {
  useAddListing,
  useDeleteListing,
  useListings,
  useUpdateListing,
} from "../hooks/useListings";
import type { Listing, ListingInput } from "../types";

// ── Auth gate ─────────────────────────────────────────────────────────────────

function LoginPrompt() {
  const { login } = useInternetIdentity();
  return (
    <div
      className="flex flex-col items-center justify-center min-h-[70vh] gap-6 text-center px-4"
      data-ocid="admin-auth-gate"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.52 0.20 145), oklch(0.40 0.17 145))",
        }}
      >
        <Lock className="w-9 h-9 text-white" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
      >
        <h2 className="font-display text-2xl font-bold text-foreground mb-2">
          Admin Access Required
        </h2>
        <p className="text-muted-foreground max-w-sm">
          Sign in with Internet Identity to manage your website portfolio
          listings.
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <Button
          onClick={() => login()}
          size="lg"
          data-ocid="admin-login-btn"
          className="gap-2 font-bold shadow-lg hover:scale-105 transition-smooth"
          style={{
            background: "oklch(0.52 0.20 145)",
            color: "oklch(0.99 0.005 0)",
          }}
        >
          <Lock className="w-4 h-4" />
          Sign in to continue
        </Button>
      </motion.div>
    </div>
  );
}

// ── Stat card ──────────────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  icon,
  gradient,
  index,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
  gradient: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="border-border shadow-sm overflow-hidden">
        <div className="h-1 w-full" style={{ background: gradient }} />
        <CardContent className="py-5 px-6 flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ background: gradient, opacity: 0.9 }}
          >
            {icon}
          </div>
          <div>
            <p className="text-2xl font-display font-bold text-foreground">
              {value}
            </p>
            <p className="text-sm text-muted-foreground">{label}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ── Main admin page ────────────────────────────────────────────────────────────

export default function AdminPage() {
  const { loginStatus } = useInternetIdentity();

  if (loginStatus !== "success") {
    return (
      <div className="min-h-screen bg-background">
        <header className="header-gradient border-b border-primary/30 shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gradient-green-yellow flex items-center justify-center shadow-sm">
              <LayoutDashboard className="w-4 h-4 text-white" />
            </div>
            <span
              className="font-display font-semibold text-lg"
              style={{ color: "oklch(0.90 0.10 78)" }}
            >
              Admin Panel
            </span>
          </div>
        </header>
        <LoginPrompt />
      </div>
    );
  }

  return <AdminPanel />;
}

function AdminPanel() {
  const { data: listings = [], isLoading } = useListings();
  const addMutation = useAddListing();
  const updateMutation = useUpdateListing();
  const deleteMutation = useDeleteListing();

  const [showAdd, setShowAdd] = useState(false);
  const [editTarget, setEditTarget] = useState<Listing | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Listing | null>(null);

  const totalCount = listings.length;
  const sponsoredCount = listings.filter((l) => l.isSponsored).length;
  const premiumCount = listings.filter((l) => l.isPremium).length;

  function handleAdd(input: ListingInput) {
    addMutation.mutate(input, {
      onSuccess: () => {
        setShowAdd(false);
        toast.success("Listing added successfully");
      },
      onError: () => toast.error("Failed to add listing"),
    });
  }

  function handleEdit(input: ListingInput) {
    if (!editTarget) return;
    updateMutation.mutate(
      { id: editTarget.id, input },
      {
        onSuccess: () => {
          setEditTarget(null);
          toast.success("Listing updated");
        },
        onError: () => toast.error("Failed to update listing"),
      },
    );
  }

  function handleDelete() {
    if (!deleteTarget) return;
    deleteMutation.mutate(deleteTarget.id, {
      onSuccess: () => {
        setDeleteTarget(null);
        toast.success("Listing deleted");
      },
      onError: () => toast.error("Failed to delete listing"),
    });
  }

  function handleToggleSponsored(listing: Listing) {
    updateMutation.mutate(
      {
        id: listing.id,
        input: { ...listing, isSponsored: !listing.isSponsored },
      },
      {
        onSuccess: () =>
          toast.success(
            `Sponsored ${!listing.isSponsored ? "enabled" : "disabled"}`,
          ),
        onError: () => toast.error("Failed to update"),
      },
    );
  }

  function handleTogglePremium(listing: Listing) {
    updateMutation.mutate(
      { id: listing.id, input: { ...listing, isPremium: !listing.isPremium } },
      {
        onSuccess: () =>
          toast.success(
            `Premium ${!listing.isPremium ? "enabled" : "disabled"}`,
          ),
        onError: () => toast.error("Failed to update"),
      },
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="header-gradient border-b border-primary/30 shadow-md sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gradient-green-yellow flex items-center justify-center shadow-sm">
              <LayoutDashboard className="w-4 h-4 text-white" />
            </div>
            <span
              className="font-display font-semibold text-lg"
              style={{ color: "oklch(0.90 0.10 78)" }}
            >
              Admin Panel
            </span>
          </div>
          <Button
            data-ocid="add-listing-btn"
            onClick={() => setShowAdd(true)}
            className="gap-2 font-bold shadow hover:scale-105 transition-smooth"
            style={{
              background: "oklch(0.78 0.20 78)",
              color: "oklch(0.18 0.06 60)",
            }}
          >
            <Plus className="w-4 h-4" />
            Add Listing
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Page title */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-3xl font-display font-bold text-foreground">
            Manage Listings
          </h1>
          <p className="text-muted-foreground mt-1">
            Add, edit, and control monetization for your website portfolio.
          </p>
        </motion.div>

        {/* Stats row */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          data-ocid="stats-row"
        >
          <StatCard
            label="Total Listings"
            value={totalCount}
            icon={<ExternalLink className="w-5 h-5 text-white" />}
            gradient="linear-gradient(135deg, oklch(0.52 0.20 145), oklch(0.44 0.17 145))"
            index={0}
          />
          <StatCard
            label="Sponsored"
            value={sponsoredCount}
            icon={<Zap className="w-5 h-5 text-white" />}
            gradient="linear-gradient(135deg, oklch(0.78 0.20 78), oklch(0.70 0.18 85))"
            index={1}
          />
          <StatCard
            label="Premium"
            value={premiumCount}
            icon={<Trophy className="w-5 h-5 text-white" />}
            gradient="linear-gradient(135deg, oklch(0.44 0.17 145), oklch(0.38 0.16 150))"
            index={2}
          />
        </div>

        {/* Table */}
        <Card className="border-border shadow-sm overflow-hidden">
          <CardHeader className="bg-muted/40 border-b border-border px-6 py-4">
            <CardTitle className="text-base font-semibold text-foreground">
              All Listings
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-6 space-y-3">
                {["sk-a", "sk-b", "sk-c", "sk-d"].map((k) => (
                  <Skeleton key={k} className="h-12 w-full rounded-md" />
                ))}
              </div>
            ) : listings.length === 0 ? (
              <div
                data-ocid="listings-empty"
                className="flex flex-col items-center justify-center py-20 gap-4 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center">
                  <ExternalLink className="w-6 h-6 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    No listings yet
                  </p>
                  <p className="text-muted-foreground text-sm mt-1">
                    Click "Add Listing" to get started.
                  </p>
                </div>
                <Button
                  data-ocid="empty-add-btn"
                  onClick={() => setShowAdd(true)}
                  variant="outline"
                  className="gap-2"
                >
                  <Plus className="w-4 h-4" /> Add First Listing
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/20">
                      <th className="text-left px-6 py-3 font-semibold text-muted-foreground">
                        Title
                      </th>
                      <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                        URL
                      </th>
                      <th className="text-center px-4 py-3 font-semibold text-muted-foreground">
                        Sponsored
                      </th>
                      <th className="text-center px-4 py-3 font-semibold text-muted-foreground">
                        Premium
                      </th>
                      <th className="text-right px-6 py-3 font-semibold text-muted-foreground">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence mode="popLayout">
                      {listings.map((listing, i) => (
                        <motion.tr
                          key={listing.id.toString()}
                          data-ocid={`listing-row-${listing.id}`}
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.2, delay: i * 0.04 }}
                          className={`border-b border-border last:border-0 hover:bg-primary/5 transition-colors duration-150 ${i % 2 === 0 ? "" : "bg-muted/5"}`}
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="font-medium text-foreground truncate max-w-[160px]">
                                {listing.title}
                              </span>
                              <div className="flex gap-1 shrink-0">
                                {listing.isSponsored && (
                                  <span
                                    className="inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-bold"
                                    style={{
                                      background: "oklch(0.78 0.20 78)",
                                      color: "oklch(0.18 0.06 60)",
                                    }}
                                  >
                                    <Zap className="w-3 h-3" />
                                  </span>
                                )}
                                {listing.isPremium && (
                                  <Badge
                                    className="py-0.5 px-1.5 text-xs"
                                    style={{
                                      background: "oklch(0.52 0.20 145)",
                                      color: "oklch(0.99 0.005 0)",
                                    }}
                                  >
                                    <Star className="w-3 h-3 fill-current" />
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <a
                              href={listing.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline truncate max-w-[200px] inline-block align-middle transition-smooth"
                              style={{ color: "oklch(0.45 0.18 145)" }}
                              title={listing.url}
                            >
                              {listing.url
                                .replace(/^https?:\/\//, "")
                                .replace(/\/$/, "")}
                            </a>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <Switch
                              data-ocid={`sponsored-toggle-${listing.id}`}
                              checked={listing.isSponsored}
                              onCheckedChange={() =>
                                handleToggleSponsored(listing)
                              }
                              disabled={updateMutation.isPending}
                              aria-label={`Toggle sponsored for ${listing.title}`}
                            />
                          </td>
                          <td className="px-4 py-4 text-center">
                            <Switch
                              data-ocid={`premium-toggle-${listing.id}`}
                              checked={listing.isPremium}
                              onCheckedChange={() =>
                                handleTogglePremium(listing)
                              }
                              disabled={updateMutation.isPending}
                              aria-label={`Toggle premium for ${listing.title}`}
                            />
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                data-ocid={`edit-btn-${listing.id}`}
                                variant="outline"
                                size="sm"
                                className="gap-1.5 h-8 border-primary/30 hover:border-primary hover:bg-primary/5"
                                onClick={() => setEditTarget(listing)}
                              >
                                <Pencil className="w-3.5 h-3.5" />
                                Edit
                              </Button>
                              <Button
                                data-ocid={`delete-btn-${listing.id}`}
                                variant="outline"
                                size="sm"
                                className="gap-1.5 h-8 text-destructive border-destructive/30 hover:bg-destructive hover:text-destructive-foreground hover:border-destructive"
                                onClick={() => setDeleteTarget(listing)}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Delete
                              </Button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      {/* Add Modal */}
      <Dialog open={showAdd} onOpenChange={(v) => !v && setShowAdd(false)}>
        <DialogContent data-ocid="add-listing-modal" className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">
              Add New Listing
            </DialogTitle>
          </DialogHeader>
          <ListingForm
            isPending={addMutation.isPending}
            onSubmit={handleAdd}
            onCancel={() => setShowAdd(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Edit Modal */}
      <Dialog
        open={!!editTarget}
        onOpenChange={(v) => !v && setEditTarget(null)}
      >
        <DialogContent data-ocid="edit-listing-modal" className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">
              Edit Listing
            </DialogTitle>
          </DialogHeader>
          {editTarget && (
            <ListingForm
              initialValues={editTarget}
              isPending={updateMutation.isPending}
              onSubmit={handleEdit}
              onCancel={() => setEditTarget(null)}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(v) => !v && setDeleteTarget(null)}
      >
        <AlertDialogContent data-ocid="delete-dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Listing?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete{" "}
              <span className="font-semibold text-foreground">
                "{deleteTarget?.title}"
              </span>
              ? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              data-ocid="delete-cancel-btn"
              onClick={() => setDeleteTarget(null)}
              disabled={deleteMutation.isPending}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              data-ocid="delete-confirm-btn"
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleteMutation.isPending ? "Deleting…" : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
