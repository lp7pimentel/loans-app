'use client';

import { useT } from '@/lib/i18n';
import { TopBar } from '@/components/app/top-bar';
import { Avatar } from '@/components/ui/avatar';
import { feedPosts } from '@/lib/mock-data';
import { Heart, MessageCircle, Plus } from 'lucide-react';

export default function FeedPage() {
  const { t } = useT();

  return (
    <div className="px-5 pb-6">
      <TopBar
        title={t.app.feed.title}
        showAvatar
        trailing={
          <button className="h-9 w-9 rounded-full bg-loan/15 border border-loan/30 hover:bg-loan/25 flex items-center justify-center transition-colors">
            <Plus size={16} className="text-loan-bright" />
          </button>
        }
      />

      <div className="space-y-4">
        {feedPosts.map((post) => (
          <article
            key={post.id}
            className="rounded-2xl bg-bg-elevated/60 border border-line/50 p-4"
          >
            <header className="flex items-center gap-3 mb-3">
              <Avatar initials={post.author.initials} tint={post.author.tint} size={38} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{post.author.name}</p>
                <p className="text-[11px] text-ink-dim">
                  {post.timeAgo}{t.app.common.hoursAgo}
                </p>
              </div>
            </header>

            <p className="text-sm leading-relaxed text-ink mb-3">{post.body}</p>

            {post.imageColor && (
              <div
                className="aspect-[4/3] rounded-xl mb-3 relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${post.imageColor}55, ${post.imageColor}11)`
                }}
              >
                <div className="absolute inset-0 grain" />
                <div className="absolute bottom-3 left-3 text-[10px] uppercase tracking-wider text-white/70">
                  Pinned by coach
                </div>
              </div>
            )}

            <footer className="flex items-center gap-5 pt-2 border-t border-line/50">
              <button className="inline-flex items-center gap-1.5 text-xs text-ink-dim hover:text-loan-bright transition-colors group">
                <Heart size={15} className="group-hover:fill-loan-bright" />
                <span className="tabular-nums">{post.reactions.likes}</span>
              </button>
              <button className="inline-flex items-center gap-1.5 text-xs text-ink-dim hover:text-loan-bright transition-colors">
                <MessageCircle size={15} />
                <span className="tabular-nums">{post.reactions.comments}</span>
              </button>
            </footer>
          </article>
        ))}
      </div>
    </div>
  );
}
