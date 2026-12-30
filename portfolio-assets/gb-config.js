/* Guestbook settings. Paste two values from your Supabase project (Project Settings > API):
     url: the Project URL, like https://abcdefgh.supabase.co
     key: the publishable key (also called the anon public key). It is meant to be public.
   Never paste the secret or service_role key here.
   Until both are filled in, the guestbook page says it opens soon.

   One-time setup: in Supabase, open SQL Editor, paste everything between the two lines, and run it.
   -----------------------------------------------------------------------------------------------
   create table public.prints (
     id bigint generated always as identity primary key,
     created_at timestamptz not null default now(),
     approved boolean not null default false,
     kind text not null check (kind in ('photo','doodle','card')),
     frame text check (frame in ('white','cream','charcoal','kraft')),
     film text check (film in ('instant','warm','bw','cyanotype','clean')),
     card text check (card in ('obsidian','rose','blueprint')),
     caption text check (char_length(caption) <= 48),
     message text check (char_length(message) <= 160),
     name text not null check (char_length(name) between 1 and 40),
     place text check (char_length(place) <= 40),
     note text check (char_length(note) <= 300),
     image_path text check (image_path ~ '^prints/[A-Za-z0-9-]+\.jpg$')
   );
   alter table public.prints enable row level security;
   grant select, insert on public.prints to anon;
   create policy "anyone reads approved prints" on public.prints for select to anon using (approved);
   create policy "anyone sends a print for review" on public.prints for insert to anon with check (approved = false);
   insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
     values ('guestbook', 'guestbook', true, 3145728, array['image/jpeg']);
   create policy "anyone uploads a print picture" on storage.objects for insert to anon
     with check (bucket_id = 'guestbook' and name like 'prints/%');
   -----------------------------------------------------------------------------------------------
   To approve a print: Table Editor > prints, tick "approved" on its row. To remove one, delete the row.
*/
window.AW_GUESTBOOK = { url: 'https://cdrcotzgqpwhlkslbalo.supabase.co', key: 'sb_publishable_OrMkMs7Dy-Vtk5D2KArP6w_-a7tOcJP' };
