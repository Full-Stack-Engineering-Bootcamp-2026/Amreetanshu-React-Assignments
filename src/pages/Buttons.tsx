import { Heart, Pencil, Star } from "lucide-react"

export default function Button() {
  return (
    <div className="min-h-screen space-y-8 bg-white p-6 text-black dark:bg-black dark:text-white">
      <h1 className="mb-6 text-2xl font-bold">Cards</h1>

      <div className="mb-8 flex cursor-pointer items-center justify-between rounded-lg bg-gradient-to-r from-purple-600 to-purple-500 p-4 transition hover:opacity-90">
        <div className="flex items-center gap-2">
          <Star className="h-5 w-5" />
          <span>Star this project on GitHub</span>
        </div>
        <span className="text-sm">View more </span>
      </div>

      <div className="space-y-3.5">
        <h2 className="text-lg font-semibold">Sizes</h2>

        <div className="flex flex-wrap gap-4">
          <button className="cursor-pointer rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-8 py-3 text-lg transition hover:opacity-90">
            Larger button
          </button>

          <button className="cursor-pointer rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-2.5 text-base transition hover:opacity-90">
            Large button
          </button>

          <button className="cursor-pointer rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2 text-sm transition hover:opacity-90">
            Regular
          </button>

          <button
            disabled
            className="cursor-not-allowed rounded-lg bg-purple-800 px-4 py-2 text-sm opacity-50"
          >
            Disabled
          </button>

          <button className="cursor-pointer rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-3 py-1.5 text-xs">
            Small
          </button>
        </div>

        <p className="text-sm text-gray-400">
          Apply <span className="font-mono">w-full</span> to any button to
          create a block level button.
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Icons</h2>

        <div className="flex flex-wrap gap-4">
          <button className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2">
            Icon right
            <Heart size={16} />
          </button>

          <button className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2">
            <Heart size={16} />
            Icon left
          </button>

          <button className="rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 p-2">
            <Heart size={16} />
          </button>

          <button className="rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 p-3">
            <Pencil size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
