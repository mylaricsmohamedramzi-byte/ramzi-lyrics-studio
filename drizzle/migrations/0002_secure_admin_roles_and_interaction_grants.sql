CREATE TYPE public.app_role AS ENUM ('admin');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read their own role rows"
ON public.user_roles FOR SELECT TO authenticated
USING (user_id = auth.uid());

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, auth
AS $function$
  SELECT _user_id = auth.uid()
     AND EXISTS (
       SELECT 1 FROM public.user_roles
       WHERE user_id = _user_id AND role = _role
     );
$function$;
REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

REVOKE ALL ON public.item_views FROM PUBLIC, anon, authenticated;
REVOKE ALL ON public.item_ratings FROM PUBLIC, anon, authenticated;
REVOKE SELECT ON public.item_rating_avg FROM PUBLIC, anon, authenticated;
REVOKE ALL ON public.item_reactions FROM PUBLIC, anon;
GRANT SELECT, INSERT, DELETE ON public.item_reactions TO authenticated;
GRANT ALL ON public.item_views, public.item_ratings, public.item_reactions TO service_role;

REVOKE ALL ON FUNCTION public.increment_item_view(text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.increment_item_view(text, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.save_item_rating(text, text, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.save_item_rating(text, text, integer) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.get_my_item_ratings(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_my_item_ratings(text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.get_my_comment_ids(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_my_comment_ids(text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.get_item_stats(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_item_stats(text) TO anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.get_item_reaction_stats(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_item_reaction_stats(text) TO anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.set_item_rating(text, text, text, integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.broadcast_interaction_change() FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.comments, public.profiles TO service_role;
GRANT ALL ON public.comments_public TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.comments TO authenticated;
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
GRANT SELECT ON public.comments_public TO anon, authenticated;