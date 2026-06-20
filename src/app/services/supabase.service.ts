import { Injectable } from '@angular/core';
import { createClient } from '@supabase/supabase-js';

@Injectable({
  providedIn: 'root'
})
export class SupabaseService {

  supabase = createClient(
    "https://ijgwzweclxumdicnqqla.supabase.co",
    "sb_publishable_K9mpMDnIxNdeDEhNhD1PHQ_H-vDoVDi"
  );

}