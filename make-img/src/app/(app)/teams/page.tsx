"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Plus, Users, Crown, Shield, User } from "lucide-react";

interface TeamMember {
  id: string;
  role: string;
  user: { id: string; name: string | null; email: string; image: string | null };
}

interface Team {
  id: string;
  name: string;
  slug: string;
  role: string;
  memberCount: number;
  members: TeamMember[];
  createdAt: string;
}

const ROLE_ICONS: Record<string, typeof Crown> = {
  owner: Crown,
  admin: Shield,
  member: User,
};

export default function TeamsPage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  const fetchTeams = useCallback(async () => {
    const res = await fetch("/api/teams");
    if (res.ok) setTeams(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchTeams();
  }, [fetchTeams]);

  const handleCreate = async () => {
    if (!newName.trim()) return;
    setCreating(true);
    const res = await fetch("/api/teams", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newName.trim() }),
    });
    if (res.ok) {
      setNewName("");
      setShowCreate(false);
      fetchTeams();
    }
    setCreating(false);
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Teams</h1>
          <p className="text-muted-foreground mt-1">
            Collaborate with shared brand kits, campaigns, and assets
          </p>
        </div>
        <Button className="gap-1" onClick={() => setShowCreate(true)}>
          <Plus className="size-4" /> Create Team
        </Button>
      </div>

      {showCreate && (
        <div className="border rounded-lg p-4 space-y-3">
          <label className="text-sm font-medium">Team Name</label>
          <div className="flex gap-2">
            <Input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="My Marketing Team"
              className="text-sm"
              onKeyDown={(e) => e.key === "Enter" && handleCreate()}
            />
            <Button onClick={handleCreate} disabled={creating || !newName.trim()}>
              {creating ? <Loader2 className="size-4 animate-spin" /> : "Create"}
            </Button>
            <Button variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
          </div>
        </div>
      )}

      {teams.length === 0 ? (
        <div className="text-center py-12 border rounded-lg">
          <Users className="size-10 mx-auto mb-3 text-muted-foreground" />
          <p className="text-muted-foreground">No teams yet</p>
          <p className="text-sm text-muted-foreground mt-1">Create a team to start collaborating</p>
        </div>
      ) : (
        <div className="space-y-4">
          {teams.map((team) => (
            <div key={team.id} className="border rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-semibold">{team.name}</h2>
                  <p className="text-xs text-muted-foreground">
                    {team.memberCount} member{team.memberCount !== 1 ? "s" : ""} &middot; Your role: {team.role}
                  </p>
                </div>
              </div>
              <div className="space-y-1">
                {team.members.map((m) => {
                  const RoleIcon = ROLE_ICONS[m.role] || User;
                  return (
                    <div key={m.id} className="flex items-center gap-2 text-sm">
                      <RoleIcon className="size-3.5 text-muted-foreground" />
                      <span>{m.user.name || m.user.email}</span>
                      <span className="text-xs text-muted-foreground ml-auto">{m.role}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
