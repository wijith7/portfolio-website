'use client'

import { useRef } from 'react'
import { MessageCircle } from 'lucide-react'
import ChatWindow from './ChatWindow'

export default function ChatWidget() {
  const dialog = useRef(null)
  return (
    <div className="print:hidden">
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}
        className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-3 text-sm font-medium text-white shadow-lg transition hover:bg-violet-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-violet-100">
        <MessageCircle size={18} aria-hidden /> Ask about Wijith
      </button>
      <dialog ref={dialog} aria-labelledby="profile-chat-title"
        onClick={event => { if (event.target === event.currentTarget) dialog.current.close() }}
        className="fixed inset-auto bottom-3 right-3 m-0 h-[min(650px,calc(100dvh-1.5rem))] max-h-none w-[min(416px,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-3xl bg-white p-0 text-zinc-900 shadow-2xl ring-1 ring-black/10 backdrop:bg-black/20 dark:bg-zinc-900 dark:text-white dark:ring-white/20 sm:bottom-6 sm:right-6 sm:h-[min(650px,calc(100dvh-3rem))]">
        <ChatWindow onClose={() => dialog.current.close()} />
      </dialog>
    </div>
  )
}
