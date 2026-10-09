"use client";

import { useState } from "react";
import { Mail, MessageSquare, User, Clock, Trash2, X } from "lucide-react";

type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
};

export function ContactMessagesTable({
  messages,
  deleteAction,
}: {
  messages: ContactMessage[];
  deleteAction: (formData: FormData) => Promise<void>;
}) {
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

  if (messages.length === 0) {
    return (
      <div className="p-12 text-center flex flex-col items-center">
        <MessageSquare className="w-12 h-12 text-gray-300 mb-4" />
        <h3 className="text-lg font-bold text-gray-900 mb-1">No messages</h3>
        <p className="text-gray-500">You haven&apos;t received any contact messages yet.</p>
      </div>
    );
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50 border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500 font-bold">
              <th className="p-4 pl-6">Sender</th>
              <th className="p-4">Message</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right pr-6">Date</th>
              <th className="p-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {messages.map((msg) => (
              <tr key={msg.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="p-4 pl-6">
                  <div className="font-bold text-gray-900 flex items-center gap-2"><User className="w-4 h-4 text-gray-400" />{msg.name}</div>
                  <div className="text-sm text-gray-500 flex items-center gap-2 mt-1"><Mail className="w-3.5 h-3.5" />{msg.email}</div>
                </td>
                <td className="p-4 max-w-md">
                  <button type="button" onClick={() => setSelectedMessage(msg)} className="group text-left w-full">
                    <p className="text-sm text-gray-600 line-clamp-2 group-hover:text-[#005E9E] transition-colors">{msg.message}</p>
                    <span className="text-xs font-bold text-[#005E9E] mt-1 inline-block">View full message</span>
                  </button>
                </td>
                <td className="p-4">{msg.isRead ? <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-800">Read</span> : <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold bg-yellow-100 text-yellow-800">New</span>}</td>
                <td className="p-4 text-right pr-6 text-sm font-medium text-gray-500"><div className="flex items-center justify-end gap-1.5"><Clock className="w-3.5 h-3.5" />{new Date(msg.createdAt).toLocaleDateString()}</div></td>
                <td className="p-4 text-center"><form action={deleteAction}><input type="hidden" name="id" value={msg.id} /><button type="submit" aria-label={`Delete message from ${msg.name}`} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button></form></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedMessage && (
        <div role="dialog" aria-modal="true" aria-labelledby="message-dialog-title" className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/50 p-4" onClick={() => setSelectedMessage(null)}>
          <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-start justify-between border-b border-gray-100 p-6 sm:p-8">
              <div><p className="text-xs font-bold uppercase tracking-widest text-[#005E9E]">Contact message</p><h2 id="message-dialog-title" className="mt-2 text-2xl font-extrabold text-[#111111]">{selectedMessage.name}</h2><p className="mt-1 text-sm text-gray-500">{selectedMessage.email}</p></div>
              <button type="button" aria-label="Close message" onClick={() => setSelectedMessage(null)} className="rounded-xl p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"><X className="h-5 w-5" /></button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto whitespace-pre-wrap p-6 text-[15px] leading-7 text-gray-700 sm:p-8">{selectedMessage.message}</div>
            <div className="flex justify-end border-t border-gray-100 p-4 sm:p-6"><button type="button" onClick={() => setSelectedMessage(null)} className="rounded-xl bg-[#005E9E] px-5 py-2.5 font-bold text-white hover:bg-[#004b7f]">Close</button></div>
          </div>
        </div>
      )}
    </>
  );
}
