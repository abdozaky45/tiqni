'use client'
import { useEffect, useState } from 'react'
import { adminApi } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Trash2 } from 'lucide-react'
import type { Subscriber } from '@tiqni/types'

const SOURCE_LABELS: Record<string, string> = {
  newsletter: 'نشرة بريدية',
  lead_magnet: 'كتيب مجاني',
}

export default function AdminSubscribersPage() {
  const [items, setItems] = useState<Subscriber[]>([])

  const load = async () => {
    const { data } = await adminApi.get<Subscriber[]>('/admin/subscribers')
    setItems(data)
  }
  useEffect(() => { load() }, [])

  const remove = async (id: string) => {
    if (!confirm('متأكد من الحذف؟')) return
    await adminApi.delete(`/admin/subscribers/${id}`)
    await load()
  }

  const exportCsv = () => {
    const rows = [['email', 'source', 'createdAt']]
    items.forEach((s) => rows.push([s.email, s.source, s.createdAt]))
    const csv = rows.map((r) => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `subscribers-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">المشتركون ({items.length})</h1>
        {items.length > 0 && (
          <Button variant="outline" onClick={exportCsv}>تصدير CSV</Button>
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border bg-card shadow-card">
        <table className="w-full text-sm">
          <thead className="border-b bg-secondary/60 text-muted-foreground">
            <tr>
              <th className="p-3 text-start">البريد الإلكتروني</th>
              <th className="p-3 text-start">المصدر</th>
              <th className="p-3 text-start">التاريخ</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((s) => (
              <tr key={s._id} className="border-b transition-colors last:border-0 hover:bg-secondary/40">
                <td className="p-3" dir="ltr">{s.email}</td>
                <td className="p-3">{SOURCE_LABELS[s.source] || s.source}</td>
                <td className="p-3 text-xs text-muted-foreground">
                  {new Date(s.createdAt).toLocaleDateString('ar')}
                </td>
                <td className="p-3">
                  <div className="flex justify-end">
                    <Button variant="ghost" size="icon" onClick={() => remove(s._id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan={4} className="p-6 text-center text-muted-foreground">لا يوجد مشتركون بعد</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
