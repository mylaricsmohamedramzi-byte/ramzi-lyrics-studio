import { Button } from '@/components/ui/button';
import { REACTION_OPTIONS, type ItemReactionSummary } from '@/hooks/useItemReactions';

type ItemReactionBarProps = {
  itemId: string | number;
  reactions: ItemReactionSummary[];
  toggleReaction: (itemId: string | number, reaction: string) => Promise<void>;
  lang: string;
};

export default function ItemReactionBar({ itemId, reactions, toggleReaction, lang }: ItemReactionBarProps) {
  return (
    <div className="emoji-row" aria-label={lang === 'ar' ? 'التفاعلات' : 'Reactions'}>
      {REACTION_OPTIONS.map((emoji) => {
        const reaction = reactions.find((row) => row.reaction_type === emoji);
        const count = reaction?.reaction_count ?? 0;
        const selected = reaction?.user_reacted ?? false;
        return (
          <Button
            key={emoji}
            type="button"
            variant="ghost"
            size="sm"
            className={`emoji-btn h-8 min-w-8 w-auto rounded-md border-0 px-1 text-xl shadow-none ${selected ? 'bg-primary/10 text-primary' : 'bg-transparent text-foreground hover:bg-primary/10'}`}
            aria-label={`${emoji} ${count}`}
            aria-pressed={selected}
            title={`${emoji} · ${count}`}
            onClick={(event) => {
              event.stopPropagation();
              void toggleReaction(itemId, emoji);
            }}
          >
            {emoji}<span aria-hidden="true" className="text-xs leading-none tabular-nums">{count}</span>
          </Button>
        );
      })}
    </div>
  );
}