"use client"

import { useState, useMemo } from "react"
import useSWR from "swr"
import {
  Search,
  MessageSquare,
  Pencil,
  Trash2,
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  FileSpreadsheet,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { getPosts, updatePost, deletePost, type Post } from "@/lib/api"
import { useLanguage } from "@/contexts/language-context"
import { CommentsModal } from "./comments-modal"
import { EditPostModal } from "./edit-post-modal"
import { DeletePostModal } from "./delete-post-modal"
import { cn } from "@/lib/utils"

const ITEMS_PER_PAGE = 10

type SortDirection = "asc" | "desc" | null
type SortKey = "title" | "body" | null

export function PostsDataGrid() {
  const { t } = useLanguage()
  const { data: posts = [], mutate } = useSWR("posts", getPosts)

  // State
  const [search, setSearch] = useState("")
  const [sortKey, setSortKey] = useState<SortKey>(null)
  const [sortDirection, setSortDirection] = useState<SortDirection>(null)
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set())
  const [currentPage, setCurrentPage] = useState(1)
  const [columnFilters, setColumnFilters] = useState<{ title: string; body: string }>({
    title: "",
    body: "",
  })
  const [columnWidths, setColumnWidths] = useState({
    row: 60,
    title: 200,
    body: 300,
    actions: 200,
  })

  // Modals
  const [commentsPost, setCommentsPost] = useState<Post | null>(null)
  const [editPost, setEditPost] = useState<Post | null>(null)
  const [deletePostData, setDeletePostData] = useState<Post | null>(null)

  // Filtered and sorted data
  const processedPosts = useMemo(() => {
    let result = [...posts]

    // Global search
    if (search) {
      const searchLower = search.toLowerCase()
      result = result.filter(
        (post) => post.title.toLowerCase().includes(searchLower) || post.body.toLowerCase().includes(searchLower),
      )
    }

    // Column filters
    if (columnFilters.title) {
      result = result.filter((post) => post.title.toLowerCase().includes(columnFilters.title.toLowerCase()))
    }
    if (columnFilters.body) {
      result = result.filter((post) => post.body.toLowerCase().includes(columnFilters.body.toLowerCase()))
    }

    // Sorting
    if (sortKey && sortDirection) {
      result.sort((a, b) => {
        const aVal = a[sortKey].toLowerCase()
        const bVal = b[sortKey].toLowerCase()
        const comparison = aVal.localeCompare(bVal)
        return sortDirection === "asc" ? comparison : -comparison
      })
    }

    return result
  }, [posts, search, columnFilters, sortKey, sortDirection])

  // Pagination
  const totalPages = Math.ceil(processedPosts.length / ITEMS_PER_PAGE)
  const paginatedPosts = processedPosts.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)

  // Handlers
  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      if (sortDirection === "asc") {
        setSortDirection("desc")
      } else if (sortDirection === "desc") {
        setSortKey(null)
        setSortDirection(null)
      }
    } else {
      setSortKey(key)
      setSortDirection("asc")
    }
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedRows(new Set(paginatedPosts.map((p) => p.id)))
    } else {
      setSelectedRows(new Set())
    }
  }

  const handleSelectRow = (id: number, checked: boolean) => {
    const newSelected = new Set(selectedRows)
    if (checked) {
      newSelected.add(id)
    } else {
      newSelected.delete(id)
    }
    setSelectedRows(newSelected)
  }

  const handleEditSave = async (id: number, data: { title: string; body: string }) => {
    try {
      await updatePost(id, data)
      await mutate(
        posts.map((p) => (p.id === id ? { ...p, ...data } : p)),
        false,
      )
      toast.success(t("postUpdated"))
      setEditPost(null)
    } catch {
      toast.error(t("errorOccurred"))
    }
  }

  const handleDelete = async (id: number) => {
    try {
      await deletePost(id)
      await mutate(
        posts.filter((p) => p.id !== id),
        false,
      )
      toast.success(t("postDeleted"))
      setDeletePostData(null)
    } catch {
      toast.error(t("errorOccurred"))
    }
  }

  const handleExportExcel = () => {
    const headers = ["Row", "Title", "Body"]
    const rows = processedPosts.map((post, index) => [index + 1, post.title, post.body])

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((row) => row.map((cell) => `"${cell}"`).join(","))].join("\n")

    const link = document.createElement("a")
    link.href = encodeURI(csvContent)
    link.download = "posts.csv"
    link.click()
    toast.success("Exported to CSV")
  }

  const handleColumnResize = (column: string, delta: number) => {
    setColumnWidths((prev) => ({
      ...prev,
      [column]: Math.max(60, prev[column as keyof typeof prev] + delta),
    }))
  }

  const SortIcon = ({ column }: { column: SortKey }) => {
    if (sortKey !== column) return <ChevronsUpDown className="h-4 w-4 text-muted-foreground" />
    if (sortDirection === "asc") return <ChevronUp className="h-4 w-4 text-primary" />
    return <ChevronDown className="h-4 w-4 text-primary" />
  }

  const ResizeHandle = ({ column }: { column: string }) => (
    <div
      className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-primary/50 group-hover:bg-border"
      onMouseDown={(e) => {
        e.preventDefault()
        const startX = e.clientX
        const startWidth = columnWidths[column as keyof typeof columnWidths]

        const handleMouseMove = (e: MouseEvent) => {
          const delta = e.clientX - startX
          handleColumnResize(column, delta)
        }

        const handleMouseUp = () => {
          document.removeEventListener("mousemove", handleMouseMove)
          document.removeEventListener("mouseup", handleMouseUp)
        }

        document.addEventListener("mousemove", handleMouseMove)
        document.addEventListener("mouseup", handleMouseUp)
      }}
    />
  )

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t("search")}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setCurrentPage(1)
            }}
            className="pl-9"
          />
        </div>
        <Button variant="outline" onClick={handleExportExcel} className="gap-2 bg-transparent">
          <FileSpreadsheet className="h-4 w-4" />
          {t("exportExcel")}
        </Button>
      </div>

      {/* DataGrid */}
      <div className="border border-border rounded-lg overflow-hidden bg-card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              {/* Header Row */}
              <tr className="bg-muted/50 border-b border-border">
                <th className="p-3 text-left" style={{ width: 40 }}>
                  <Checkbox
                    checked={paginatedPosts.length > 0 && paginatedPosts.every((p) => selectedRows.has(p.id))}
                    onCheckedChange={handleSelectAll}
                  />
                </th>
                <th className="p-3 text-left group relative" style={{ width: columnWidths.row }}>
                  <span className="text-sm font-semibold text-foreground">{t("row")}</span>
                  <ResizeHandle column="row" />
                </th>
                <th className="p-3 text-left group relative" style={{ width: columnWidths.title }}>
                  <button
                    onClick={() => handleSort("title")}
                    className="flex items-center gap-1 text-sm font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    {t("title")}
                    <SortIcon column="title" />
                  </button>
                  <ResizeHandle column="title" />
                </th>
                <th className="p-3 text-left group relative" style={{ width: columnWidths.body }}>
                  <button
                    onClick={() => handleSort("body")}
                    className="flex items-center gap-1 text-sm font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    {t("body")}
                    <SortIcon column="body" />
                  </button>
                  <ResizeHandle column="body" />
                </th>
                <th className="p-3 text-left group relative" style={{ width: columnWidths.actions }}>
                  <span className="text-sm font-semibold text-foreground">{t("actions")}</span>
                  <ResizeHandle column="actions" />
                </th>
              </tr>
              {/* Filter Row */}
              <tr className="bg-muted/30 border-b border-border">
                <th className="p-2" />
                <th className="p-2" />
                <th className="p-2">
                  <Input
                    placeholder={`${t("title")}...`}
                    value={columnFilters.title}
                    onChange={(e) => {
                      setColumnFilters((prev) => ({ ...prev, title: e.target.value }))
                      setCurrentPage(1)
                    }}
                    className="h-8 text-xs"
                  />
                </th>
                <th className="p-2">
                  <Input
                    placeholder={`${t("body")}...`}
                    value={columnFilters.body}
                    onChange={(e) => {
                      setColumnFilters((prev) => ({ ...prev, body: e.target.value }))
                      setCurrentPage(1)
                    }}
                    className="h-8 text-xs"
                  />
                </th>
                <th className="p-2" />
              </tr>
            </thead>
            <tbody>
              {paginatedPosts.map((post, index) => (
                <tr
                  key={post.id}
                  className={cn(
                    "border-b border-border last:border-0 hover:bg-muted/30 transition-colors",
                    selectedRows.has(post.id) && "bg-primary/5",
                  )}
                >
                  <td className="p-3">
                    <Checkbox
                      checked={selectedRows.has(post.id)}
                      onCheckedChange={(checked) => handleSelectRow(post.id, checked as boolean)}
                    />
                  </td>
                  <td className="p-3 text-sm text-muted-foreground">
                    {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                  </td>
                  <td className="p-3">
                    <span className="text-sm text-foreground line-clamp-2">{post.title}</span>
                  </td>
                  <td className="p-3">
                    <span className="text-sm text-muted-foreground line-clamp-2">{post.body}</span>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-primary hover:text-primary hover:bg-primary/10"
                        onClick={() => setCommentsPost(post)}
                        title={t("viewComments")}
                      >
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-chart-2 hover:text-chart-2 hover:bg-chart-2/10"
                        onClick={() => setEditPost(post)}
                        title={t("edit")}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => setDeletePostData(post)}
                        title={t("delete")}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-muted/30">
          <div className="text-sm text-muted-foreground">
            {selectedRows.size > 0 && <span>{selectedRows.size} selected</span>}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages}
            </span>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 bg-transparent"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 bg-transparent"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <CommentsModal post={commentsPost} onClose={() => setCommentsPost(null)} />
      <EditPostModal post={editPost} onClose={() => setEditPost(null)} onSave={handleEditSave} />
      <DeletePostModal post={deletePostData} onClose={() => setDeletePostData(null)} onConfirm={handleDelete} />
    </div>
  )
}
