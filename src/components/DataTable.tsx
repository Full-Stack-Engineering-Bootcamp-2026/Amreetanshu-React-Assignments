import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table"

import { useEffect, useState } from "react"

type Character = {
  id: number
  name: string
  status: string
  species: string
  gender: string
  image: string
}

const DataTablePagination = () => {
  const [data, setData] = useState<Character[]>([])
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character?page=${page}`)
      .then((res) => res.json())
      .then((res) => setData(res.results))
      .catch((err) => console.error(err))
  }, [page])

  return (
    <div className="space-y-4">

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Character</TableHead>
            <TableHead>Species</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Gender</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.map((char) => (
            <TableRow key={char.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <img src={char.image} className="h-8 w-8 rounded-full" />
                  {char.name}
                </div>
              </TableCell>
              <TableCell>{char.species}</TableCell>
              <TableCell>
  <span
    className={`
      px-2 py-1 rounded-md text-xs font-medium
      ${
        char.status === "Alive"
          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
          : char.status === "Dead"
          ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
          : "bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400"
      }
    `}
  >
    {char.status}
  </span>
</TableCell>
              <TableCell>{char.gender}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      
      <div className="flex justify-center gap-4">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          className="px-4 py-2 bg-zinc-200 dark:bg-zinc-800 rounded"
        >
          Prev
        </button>

        <span className="px-2 mt-1.5">Page {page}</span>

        <button
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 bg-zinc-200 dark:bg-zinc-800 rounded"
        >
          Next
        </button>
      </div>

    </div>
  )
}

export default DataTablePagination