"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { ClientsTable } from "@/components/clients/clients-table";
import { ClientFormDialog } from "@/components/clients/client-form-dialog";
import type { getClients } from "@/lib/queries/client";
import { useRouter } from "next/navigation";
import { deleteClient } from "@/lib/actions/client";
import { useDebounce } from "@/hooks/use-debounce";
import { AlertTriangle } from "lucide-react";
import {
  ClientsToolbar,
  type ClientSort,
  ClientView,
} from "@/components/clients/clients-toolbar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";

type Clients = Awaited<ReturnType<typeof getClients>>;
type Client = Clients[number];

type ClientFilters = {
  status: "All" | "Active" | "Inactive";
  projectFilter: "All" | "Has Projects" | "No Projects";
  createdDate: "Any time" | "This week" | "This month" | "Last 3 months";
};

type ClientsPageContentProps = {
  clients: Clients;
};

export function ClientsPageContent({ clients }: ClientsPageContentProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [clientToDelete, setClientToDelete] = useState<Client | null>(null);
  const [deleteError, setDeleteError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [formKey, setFormKey] = useState(0);
  const [appliedFilters, setAppliedFilters] = useState<ClientFilters>({
    status: "All",
    projectFilter: "All",
    createdDate: "Any time",
  });
  const [sortBy, setSortBy] = useState<ClientSort>("Name (A-Z)");
  const [view, setView] = useState<ClientView>("list");
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  const filteredClients = useMemo(() => {
    const result = clients.filter((client) => {
      // Search filter
      const query = debouncedSearchQuery.trim().toLowerCase();

      const matchesSearch =
        !query ||
        client.name.toLowerCase().includes(query) ||
        (client.company?.toLowerCase().includes(query) ?? false) ||
        (client.email?.toLowerCase().includes(query) ?? false) ||
        (client.phone?.toLowerCase().includes(query) ?? false);

      // Status filter
      const matchesStatus =
        appliedFilters.status === "All" ||
        client.status === appliedFilters.status.toUpperCase();

      // Projects filter
      const projectCount = client._count.projects;

      const matchesProjects =
        appliedFilters.projectFilter === "All" ||
        (appliedFilters.projectFilter === "Has Projects" && projectCount > 0) ||
        (appliedFilters.projectFilter === "No Projects" && projectCount === 0);

      // Created date filter
      const now = new Date();
      let startDate: Date | null = null;

      if (appliedFilters.createdDate === "This week") {
        startDate = new Date(now);
        const day = now.getDay();
        const daysSinceMonday = day === 0 ? 6 : day - 1;

        startDate.setDate(now.getDate() - daysSinceMonday);
        startDate.setHours(0, 0, 0, 0);
      } else if (appliedFilters.createdDate === "This month") {
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      } else if (appliedFilters.createdDate === "Last 3 months") {
        startDate = new Date(now);
        startDate.setMonth(now.getMonth() - 3);
        startDate.setHours(0, 0, 0, 0);
      }

      const matchesCreatedDate =
        !startDate || new Date(client.createdAt) >= startDate;

      return (
        matchesSearch && matchesStatus && matchesProjects && matchesCreatedDate
      );
    });

    return result.sort((a, b) => {
      switch (sortBy) {
        case "Name (A-Z)":
          return a.name.localeCompare(b.name);
        case "Name (Z-A)":
          return b.name.localeCompare(a.name);
        case "Recently Added":
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        case "Oldest Added":
          return (
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          );
        case "Recently Updated":
          return (
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
          );
        case "Most Projects":
          return b._count.projects - a._count.projects;
        default:
          return 0;
      }
    });
  }, [clients, debouncedSearchQuery, appliedFilters, sortBy]);

  const handleConfirmDelete = async () => {
    if (!clientToDelete || isDeleting) return;

    setIsDeleting(true);
    setDeleteError("");

    try {
      const result = await deleteClient(clientToDelete.id);

      if (!result.success) {
        const errorMessage = result.error || "Failed to delete client.";

        setDeleteError(errorMessage);
        toast.error(errorMessage);
        return;
      }

      toast.success("Client deleted successfully.");

      setDeleteDialogOpen(false);
      setClientToDelete(null);

      router.refresh();
    } catch {
      const errorMessage = "Something went wrong. Please try again.";

      setDeleteError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsDeleting(false);
    }
  };

  function handleAddClient() {
    setSelectedClient(null);
    setFormKey((k) => k + 1);
    setDialogOpen(true);
  }

  function handleEditClient(client: Client) {
    setSelectedClient(client);
    setFormKey((k) => k + 1);
    setDialogOpen(true);
  }

  const handleDeleteClient = (clientId: string) => {
    const client = clients.find((item) => item.id === clientId);

    if (!client) return;

    setClientToDelete(client);
    setDeleteError("");
    setDeleteDialogOpen(true);
  };

  return (
    <>
      <ClientsToolbar
        onAddClient={handleAddClient}
        onSearchChange={setSearchQuery}
        onApplyFilters={setAppliedFilters}
        sortBy={sortBy}
        onSortChange={setSortBy}
        view={view}
        onViewChange={setView}
      />

      {filteredClients.length > 0 ? (
        <ClientsTable
          clients={filteredClients}
          onEditClient={handleEditClient}
          onDeleteClient={handleDeleteClient}
          view={view}
        />
      ) : (
        <div className="flex min-h-[320px] flex-col items-center justify-center rounded-xl border border-border bg-card px-6 py-12 text-center">
          <div className="mb-5 flex size-14 items-center justify-center rounded-full bg-primary/10">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-primary"
              aria-hidden="true"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="10" cy="7" r="4" />
              <path d="M20 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>

          <h2 className="text-base font-semibold text-foreground">
            {clients.length === 0 ? "No clients yet" : "No matching clients"}
          </h2>

          <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
            {clients.length === 0
              ? "Add your first client to start managing projects, tasks and invoices."
              : "No clients match your search. Try a different name, company, email or phone."}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button onClick={handleAddClient}>+ Add Client</Button>

            <Button variant="outline" disabled>
              Import Clients
            </Button>
          </div>
        </div>
      )}

      <ClientFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        client={selectedClient}
        key={formKey}
      />
      <Dialog
        open={deleteDialogOpen}
        onOpenChange={(open) => {
          if (!isDeleting) {
            setDeleteDialogOpen(open);

            if (!open) {
              setClientToDelete(null);
              setDeleteError("");
            }
          }
        }}
      >
        <DialogContent className="sm:max-w-md p-6">
          {/* Warning icon */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-950/40">
              <AlertTriangle
                className="size-6 text-red-600 dark:text-red-400"
                aria-hidden="true"
              />
            </div>

            <DialogHeader className="items-center gap-2 text-center">
              <DialogTitle className="text-lg font-semibold tracking-tight">
                Delete client?
              </DialogTitle>

              <DialogDescription className="text-sm leading-6">
                Are you sure you want to delete{" "}
                <span className="font-medium text-foreground">
                  {clientToDelete?.name}
                </span>
                ? This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
          </div>

          {/* Error message */}
          {deleteError && (
            <p
              role="alert"
              className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive"
            >
              {deleteError}
            </p>
          )}

          {/* Footer actions */}
          <DialogFooter className="-mx-6 -mb-6 rounded-b-xl border-t border-border bg-muted/30 px-6 py-4">
            <Button
              type="button"
              variant="outline"
              disabled={isDeleting}
              onClick={() => setDeleteDialogOpen(false)}
            >
              Cancel
            </Button>

            <Button
              type="button"
              variant="destructive"
              disabled={isDeleting}
              onClick={handleConfirmDelete}
            >
              {isDeleting ? "Deleting..." : "Delete Client"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
