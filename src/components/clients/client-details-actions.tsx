"use client";

import { useState } from "react";
import { Pencil, Trash2, AlertTriangle } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ClientFormDialog } from "@/components/clients/client-form-dialog";
import { deleteClient } from "@/lib/actions/client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type EditableClient = {
  id: string;
  name: string;
  company: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  status: "ACTIVE" | "INACTIVE";
};

type ClientDetailsActionsProps = {
  client: EditableClient;
};

export function ClientDetailsActions({ client }: ClientDetailsActionsProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const router = useRouter();

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [formKey, setFormKey] = useState(0);
  const handleDeleteClient = async () => {
    if (isDeleting) return;

    setIsDeleting(true);
    setDeleteError("");

    try {
      const result = await deleteClient(client.id);

      if (!result.success) {
        const errorMessage = result.error || "Failed to delete client.";

        setDeleteError(errorMessage);
        toast.error(errorMessage);
        return;
      }

      toast.success("Client deleted successfully.");

      setDeleteDialogOpen(false);
      router.push("/clients");
      router.refresh();
    } catch {
      const errorMessage = "Something went wrong. Please try again.";

      setDeleteError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <div className="flex items-center justify-end gap-3">
        <Button
          onClick={() => {
            setFormKey((k) => k + 1);
            setDialogOpen(true);
          }}
        >
          <Pencil className="mr-2 size-4" />
          Edit Client
        </Button>

        <Button
          variant="destructive"
          onClick={() => {
            setDeleteError("");
            setDeleteDialogOpen(true);
          }}
        >
          <Trash2 className="mr-2 size-4" />
          Delete Client
        </Button>
      </div>
      <ClientFormDialog
        key={formKey}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        client={client}
      />
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader className="items-center text-center">
            <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-destructive/10">
              <AlertTriangle className="size-6 text-destructive" />
            </div>

            <DialogTitle className="text-center">Delete client?</DialogTitle>

            <DialogDescription className="text-center">
              Are you sure you want to delete{" "}
              <span className="font-medium text-foreground">{client.name}</span>
              ? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          {deleteError && (
            <p className="text-center text-sm text-destructive">
              {deleteError}
            </p>
          )}

          <DialogFooter className="border-t border-border pt-4 sm:justify-center">
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
              disabled={isDeleting}
            >
              Cancel
            </Button>

            <Button
              variant="destructive"
              onClick={handleDeleteClient}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete Client"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
