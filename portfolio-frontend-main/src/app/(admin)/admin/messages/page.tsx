'use client';

import { useEffect, useState } from 'react';
import { Search, Trash2, CheckCircle, Loader2 } from 'lucide-react';
import {
  getMessages,
  markAsRead,
  deleteMessage,
  type Message,
} from '@/lib/messagesStore';

const MessagePage = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function load() {
      setMessages(await getMessages());
      setLoading(false);
    }
    load();
  }, []);

  const filteredMessages = messages.filter(
    msg =>
      msg.name.toLowerCase().includes(search.toLowerCase()) ||
      msg.email.toLowerCase().includes(search.toLowerCase()) ||
      msg.message.toLowerCase().includes(search.toLowerCase()),
  );

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return;
    await deleteMessage(id);
    setMessages(prev => prev.filter(msg => msg.id !== id));
  };

  const handleMarkAsRead = async (id: string) => {
    await markAsRead(id);
    setMessages(prev =>
      prev.map(msg => (msg.id === id ? { ...msg, status: 'Read' } : msg)),
    );
  };

  const getStatusColor = (status: string) => {
    return status === 'Unread' ? 'bg-blue-500' : 'bg-green-500';
  };

  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Messages
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Messages submitted through your site&apos;s contact form
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-4">
        <div className="relative max-w-md">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Search by name, email or message..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent dark:bg-gray-800 dark:text-white"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="animate-spin text-[#FF6B35]" size={32} />
          </div>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="px-4 py-3 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Name
                </th>
                <th className="px-4 py-3 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Email
                </th>
                <th className="px-4 py-3 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Phone
                </th>
                <th className="px-4 py-3 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Message
                </th>
                <th className="px-4 py-3 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Date
                </th>
                <th className="px-4 py-3 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Status
                </th>
                <th className="px-4 py-3 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredMessages.map(msg => {
                const isUnread = msg.status === 'Unread';

                return (
                  <tr
                    key={msg.id}
                    className={`
                    transition duration-200
                    ${
                      isUnread
                        ? 'bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 font-medium'
                        : 'bg-white dark:bg-gray-800 opacity-80 hover:opacity-100 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                    }
                  `}
                  >
                    <td
                      className={`px-4 py-3 text-sm ${isUnread ? 'font-semibold text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}
                    >
                      {msg.name}
                    </td>
                    <td
                      className={`px-4 py-3 text-sm ${isUnread ? 'text-gray-700 dark:text-gray-300' : 'text-gray-500 dark:text-gray-500'}`}
                    >
                      {msg.email}
                    </td>
                    <td
                      className={`px-4 py-3 text-sm ${isUnread ? 'text-gray-700 dark:text-gray-300' : 'text-gray-500 dark:text-gray-500'}`}
                    >
                      {msg.phone || '—'}
                    </td>
                    <td
                      className={`px-4 py-3 text-sm max-w-[240px] truncate ${isUnread ? 'text-gray-700 dark:text-gray-300' : 'text-gray-500 dark:text-gray-500'}`}
                      title={msg.message}
                    >
                      {msg.message}
                    </td>
                    <td
                      className={`px-4 py-3 text-sm ${isUnread ? 'text-gray-700 dark:text-gray-300' : 'text-gray-500 dark:text-gray-500'}`}
                    >
                      {msg.createdAt}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex px-2 py-1 rounded-full text-xs font-medium text-white ${getStatusColor(msg.status)}`}
                      >
                        {msg.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {msg.status === 'Unread' && (
                          <button
                            onClick={() => handleMarkAsRead(msg.id)}
                            className="p-1 text-green-600 hover:bg-green-50 rounded-lg transition"
                            title="Mark as Read"
                          >
                            <CheckCircle size={18} />
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(msg.id)}
                          className="p-1 text-red-600 hover:bg-red-50 rounded-lg transition"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredMessages.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-8 text-center text-gray-500 dark:text-gray-400"
                  >
                    No messages yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default MessagePage;
