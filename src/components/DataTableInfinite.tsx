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

const DataTableInfinite = () => {
  const [data, setData] = useState<Character[]>([])
  const [page, setPage] = useState(1)

  
  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character?page=${page}`)
      .then((res) => res.json())
      .then((res) =>
        setData((prev) => [...prev, ...res.results]) // append data
      )
  }, [page])

  
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 100
      ) {
        setPage((p) => p + 1)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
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
            <TableCell>{char.status}</TableCell>
            <TableCell>{char.gender}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export default DataTableInfinite