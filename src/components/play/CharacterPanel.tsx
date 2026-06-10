const INVENTORY = ["Dagger", "Torch", "Thieves' Tools"] as const;

export function CharacterPanel() {
  return (
    <aside className="w-72 space-y-4 border-r border-zinc-800 p-4">
      <div>
        <p className="text-xs uppercase tracking-widest text-zinc-500">
          Campaign
        </p>
        <h2 className="text-lg font-semibold">The Broken Crown</h2>
        <p className="text-sm text-zinc-400">The Gilded Tankard</p>
      </div>

      <div className="space-y-3 rounded-lg border border-zinc-800 bg-zinc-900 p-4">
        <p className="font-semibold">Elara</p>
        <p className="text-sm text-zinc-400">Rogue · Level 1</p>

        <div>
          <div className="mb-1 flex justify-between text-sm">
            <span>HP</span>
            <span>12 / 12</span>
          </div>
          <div className="h-2 rounded-full bg-zinc-800">
            <div className="h-full w-full rounded-full bg-red-500" />
          </div>
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium">Inventory</p>
        <div className="flex flex-wrap gap-2">
          {INVENTORY.map((item) => (
            <span
              key={item}
              className="rounded-md bg-zinc-800 px-2 py-1 text-xs"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}
