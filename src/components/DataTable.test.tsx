import { render, screen, waitFor, fireEvent } from "@testing-library/react"
import DataTablePagination from "./DataTable"

describe("DataTablePagination", () => {
  const mockResults = [
    {
      id: 1,
      name: "Rick Sanchez",
      status: "Alive",
      species: "Human",
      gender: "Male",
      image: "https://example.com/rick.png",
    },
  ]

  beforeEach(() => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      json: vi.fn().mockResolvedValue({ results: mockResults }),
    } as unknown as Response)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it("renders the table header and pagination controls", async () => {
    render(<DataTablePagination />)

    expect(screen.getByText(/character/i)).toBeInTheDocument()
    expect(screen.getByText(/species/i)).toBeInTheDocument()
    expect(screen.getByText(/status/i)).toBeInTheDocument()
    expect(screen.getByText(/gender/i)).toBeInTheDocument()

    await waitFor(() =>
      expect(screen.getByText(/rick sanchez/i)).toBeInTheDocument()
    )
    expect(screen.getByRole("button", { name: /prev/i })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /next/i })).toBeInTheDocument()
    expect(screen.getByText(/page 1/i)).toBeInTheDocument()
  })

  it("increments the page when next is clicked", async () => {
    render(<DataTablePagination />)

    await screen.findByText(/rick sanchez/i)

    fireEvent.click(screen.getByRole("button", { name: /next/i }))

    await waitFor(() => expect(screen.getByText(/page 2/i)).toBeInTheDocument())
    expect(globalThis.fetch).toHaveBeenCalledWith(
      "https://rickandmortyapi.com/api/character?page=2"
    )
  })

  it("does not go below page 1 when prev is clicked on the first page", async () => {
    render(<DataTablePagination />)

    await screen.findByText(/rick sanchez/i)

    fireEvent.click(screen.getByRole("button", { name: /prev/i }))

    await waitFor(() => expect(screen.getByText(/page 1/i)).toBeInTheDocument())
    expect(globalThis.fetch).toHaveBeenCalledWith(
      "https://rickandmortyapi.com/api/character?page=1"
    )
  })
})
