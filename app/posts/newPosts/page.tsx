// 

"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import Link from "next/link";

const posts = [
  {
    id: 1,
    title: "Первый пост",
    author: "Samir",
    date: "14 Apr 2025",
    description: "Это простой пример поста для дашборда.",
  },
  {
    id: 2,
    title: "Next.js + Tailwind",
    author: "Samir",
    date: "15 Apr 2025",
    description: "Как быстро сделать красивый UI на Next.js.",
  },
  {
    id: 3,
    title: "UI как в Dashboard",
    author: "Samir",
    date: "16 Apr 2025",
    description: "Адаптируем финансовый дашборд под посты.",
  },
];

export default function PostsPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}

      {/* Main */}
      <main className="flex-1 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">Dashboard постов</h2>
          <Button className="gap-2">
            <Plus size={18} /> Новый пост
          </Button>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 mb-6 max-w-md">
          <Search size={18} className="text-gray-400" />
          <Input placeholder="Поиск постов..." />
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Card key={post.id} className="rounded-2xl shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">{post.title}</CardTitle>
                <p className="text-sm text-gray-500">{post.author} • {post.date}</p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">{post.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-4 text-gray-500">
                    <span className="flex items-center gap-1"><Heart size={16} /> 12</span>
                    <span className="flex items-center gap-1"><MessageCircle size={16} /> 4</span>
                  </div>
                  <Button variant="ghost" size="sm">Читать</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
