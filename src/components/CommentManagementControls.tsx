import { Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

type CommentManagementControlsProps = {
  commentId: string;
  content: string;
  canManage: boolean;
  lang: string;
  onEdit: (commentId: string, content: string) => Promise<boolean>;
  onDelete: (commentId: string) => Promise<boolean>;
};

export default function CommentManagementControls({ commentId, content, canManage, lang, onEdit, onDelete }: CommentManagementControlsProps) {
  if (!canManage) return null;

  return (
    <div className="absolute left-2 top-1/2 -translate-y-1/2 flex gap-1 opacity-0 group-hover/comment:opacity-100 transition-opacity bg-black/75 p-1 rounded backdrop-blur-sm border border-white/10">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="h-8 w-8 text-blue-400 hover:text-blue-300"
        title={lang === 'ar' ? 'تعديل' : 'Edit'}
        aria-label={lang === 'ar' ? 'تعديل التعليق' : 'Edit comment'}
        onMouseDown={(event) => {
          event.stopPropagation();
          event.preventDefault();
          const updated = window.prompt(lang === 'ar' ? 'تعديل التعليق' : 'Edit comment', content);
          if (updated?.trim()) void onEdit(commentId, updated.trim());
        }}
      >
        <Edit className="w-3.5 h-3.5" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="h-8 w-8 text-red-400 hover:text-red-300"
        title={lang === 'ar' ? 'حذف' : 'Delete'}
        aria-label={lang === 'ar' ? 'حذف التعليق' : 'Delete comment'}
        onMouseDown={(event) => {
          event.stopPropagation();
          event.preventDefault();
          if (window.confirm(lang === 'ar' ? 'حذف التعليق؟' : 'Delete comment?')) void onDelete(commentId);
        }}
      >
        <Trash2 className="w-3.5 h-3.5" />
      </Button>
    </div>
  );
}