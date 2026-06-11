import { Injectable } from '@angular/core';
import { createClient } from '@supabase/supabase-js';

@Injectable({
  providedIn: 'root'
})
export class SupabaseService {

  supabase = createClient(
    "https://idgvpgfnqkjqquztbvyg.supabase.co",
    "sb_publishable_xYH95ftod7CAa0d__Hn7Qw_Cs2NOijb"
  );

}