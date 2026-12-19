"use client";

import { Ban, CircleCheck, HandHelping, MoreVertical, ShieldCheck, UserRound } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Pagination } from "@/components/Pagination";
import { EmptyState, ErrorState, Spinner } from "@/components/states";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Dropdown, DropdownContent, DropdownItem, DropdownTrigger } from "@/components/ui/dropdown";
import { Input, Select } from "@/components/ui/field";
import { Table, Td, Th } from "@/components/ui/table";
import { useApi } from "@/hooks/useApi";
import { api, errorMessage } from "@/lib/api";
import type { Page, User } from "@/lib/types";
import { useSession } from "@/providers/SessionProvider";

export function UserTable() {
  const { user: me } = useSession();
  const [filters, setFilters] = useState({ status: "", q: "", page: 1 });
  const [promoting, setPromoting] = useState<User | null>(null);
  const query = new URLSearchParams({ page: String(filters.page), limit: "10" });
  if (filters.status) query.set("status", filters.status);
  if (filters.q.trim()) query.set("q", filters.q.trim());
  const { data, error, reload } = useApi<Page<User>>(`/users?${query}`, { auth: true });

  async function change(user: User, path: "status" | "role", body: object, success: string) {
    try {
      await api(`/users/${user.id}/${path}`, { method: "PATCH", auth: true, body });
      toast.success(success);
    } catch (e) {
      toast.error(errorMessage(e));
    }
    reload();
  }

  return (
    <>
      <div className="mb-5 grid gap-4 sm:max-w-xl sm:grid-cols-2">
        <Select label="Status" value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value, page: 1 })}>
          <option value="">All users</option>
          <option value="active">Active</option>
          <option value="blocked">Blocked</option>
        </Select>
        <Input label="Search" type="search" placeholder="Name or email" value={filters.q} onChange={(e) => setFilters({ ...filters, q: e.target.value, page: 1 })} />
      </div>

      {error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : !data ? (
        <Spinner label="Loading users" />
      ) : data.items.length === 0 ? (
        <EmptyState title="No users match">Change the filter or the search text.</EmptyState>
      ) : (
        <>
          <Table className="min-w-3xl">
            <thead>
              <tr>
                <Th>Avatar</Th>
                <Th>Name</Th>
                <Th>Email</Th>
                <Th>Role</Th>
                <Th>Status</Th>
                <Th className="text-right">Actions</Th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((u) => (
                <tr key={u.id}>
                  <Td>
                    <img src={u.image} alt="" className="size-10 rounded-full object-cover" />
                  </Td>
                  <Td className="font-semibold">{u.name}</Td>
                  <Td>{u.email}</Td>
                  <Td>
                    <Badge tone={u.role} />
                  </Td>
                  <Td>
                    <Badge tone={u.status} />
                  </Td>
                  <Td className="text-right">
                    {u.id === me!.id ? (
                      <span className="text-ink-soft">You</span>
                    ) : (
                      <Dropdown>
                        <DropdownTrigger asChild>
                          <Button variant="ghost" size="icon" aria-label={`Actions for ${u.name}`}>
                            <MoreVertical />
                          </Button>
                        </DropdownTrigger>
                        <DropdownContent>
                          {u.status === "active" ? (
                            <DropdownItem className="text-cell" onSelect={() => void change(u, "status", { status: "blocked" }, `${u.name} is blocked`)}>
                              <Ban /> Block
                            </DropdownItem>
                          ) : (
                            <DropdownItem onSelect={() => void change(u, "status", { status: "active" }, `${u.name} is unblocked`)}>
                              <CircleCheck /> Unblock
                            </DropdownItem>
                          )}
                          {u.role === "donor" && (
                            <DropdownItem onSelect={() => void change(u, "role", { role: "volunteer" }, `${u.name} is now a volunteer`)}>
                              <HandHelping /> Make volunteer
                            </DropdownItem>
                          )}
                          {u.role !== "admin" && (
                            <DropdownItem onSelect={() => setPromoting(u)}>
                              <ShieldCheck /> Make admin
                            </DropdownItem>
                          )}
                          {u.role !== "donor" && (
                            <DropdownItem onSelect={() => void change(u, "role", { role: "donor" }, `${u.name} is now a donor`)}>
                              <UserRound /> Make donor
                            </DropdownItem>
                          )}
                        </DropdownContent>
                      </Dropdown>
                    )}
                  </Td>
                </tr>
              ))}
            </tbody>
          </Table>
          <Pagination {...data} onChange={(page) => setFilters({ ...filters, page })} />
        </>
      )}

      <Dialog
        open={Boolean(promoting)}
        onOpenChange={(open) => !open && setPromoting(null)}
        title="Give admin access?"
        description={`${promoting?.name} will be able to manage every user and request.`}
      >
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setPromoting(null)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              const target = promoting!;
              setPromoting(null);
              void change(target, "role", { role: "admin" }, `${target.name} is now an admin`);
            }}
          >
            Make admin
          </Button>
        </div>
      </Dialog>
    </>
  );
}
