const SUPABASE_URL =
  process.env.SUPABASE_URL ||
  process.env.VITE_SUPABASE_URL ||
  'https://maxiezukvfjmvdwqnzvo.supabase.co';

const SUPABASE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  process.env.VITE_SUPABASE_ANON_KEY ||
  'sb_publishable_8m0J8cnz3e1VEFK9STJLmg_RTkMp9xm';

const RPC_SECRET =
  process.env.SUPABASE_RPC_SECRET ||
  'wh_designs_rpc_secret_2026_work_hits_different_9944';

function mapDesignRow(row) {
  if (!row) return null;
  return {
    _id: row.id,
    id: row.id,
    title: row.title,
    category: row.category,
    description: row.description,
    imageUrl: row.image_url,
    images: Array.isArray(row.images) ? row.images : [],
    videoUrl: row.video_url || '',
    specifications: Array.isArray(row.specifications) ? row.specifications : [],
    clientName: row.client_name || 'WH Client Fleet',
    featured: Boolean(row.featured),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapTeamRow(row) {
  if (!row) return null;
  return {
    _id: row.id,
    id: row.id,
    name: row.name,
    role: row.role,
    position: row.position || 'head-designer',
    photoUrl: row.photo_url || '',
    bio: row.bio,
    phone: row.phone || '',
    email: row.email || '',
    languages: Array.isArray(row.languages) ? row.languages : [],
    socialLinks: row.social_links || {},
    order: row.display_order || 0,
    createdAt: row.created_at,
  };
}

async function supabaseRequest(endpoint, options = {}) {
  const url = `${SUPABASE_URL}/rest/v1/${endpoint}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Supabase REST error ${res.status}: ${text}`);
  }

  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return res.json();
  }
  return null;
}

async function fetchDesignsFromSupabase() {
  const rows = await supabaseRequest('designs?select=*&order=created_at.desc');
  return Array.isArray(rows) ? rows.map(mapDesignRow) : [];
}

async function fetchDesignByIdFromSupabase(id) {
  const rows = await supabaseRequest(`designs?id=eq.${encodeURIComponent(id)}&select=*&limit=1`);
  return Array.isArray(rows) && rows[0] ? mapDesignRow(rows[0]) : null;
}

async function upsertDesignInSupabase(data) {
  const payload = {
    p_secret: RPC_SECRET,
    p_id: data._id || data.id || `design-${Date.now()}`,
    p_title: data.title,
    p_category: data.category || 'bus-exterior',
    p_description: data.description,
    p_image_url: data.imageUrl,
    p_images: Array.isArray(data.images) ? data.images : [],
    p_video_url: data.videoUrl || '',
    p_specifications: Array.isArray(data.specifications) ? data.specifications : [],
    p_client_name: data.clientName || 'WH Client Fleet',
    p_featured: Boolean(data.featured),
  };

  const row = await supabaseRequest('rpc/wh_upsert_design', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

  return mapDesignRow(row);
}

async function deleteDesignInSupabase(id) {
  await supabaseRequest('rpc/wh_delete_design', {
    method: 'POST',
    body: JSON.stringify({ p_secret: RPC_SECRET, p_id: id }),
  });
  return true;
}

async function fetchTeamFromSupabase() {
  const rows = await supabaseRequest('team?select=*&order=display_order.asc,created_at.asc');
  return Array.isArray(rows) ? rows.map(mapTeamRow) : [];
}

async function fetchTeamMemberByIdFromSupabase(id) {
  const rows = await supabaseRequest(`team?id=eq.${encodeURIComponent(id)}&select=*&limit=1`);
  return Array.isArray(rows) && rows[0] ? mapTeamRow(rows[0]) : null;
}

async function upsertTeamInSupabase(data) {
  const payload = {
    p_secret: RPC_SECRET,
    p_id: data._id || data.id || `team-${Date.now()}`,
    p_name: data.name,
    p_role: data.role,
    p_position: data.position || 'head-designer',
    p_photo_url: data.photoUrl || '',
    p_bio: data.bio || '',
    p_phone: data.phone || '',
    p_email: data.email || '',
    p_languages: Array.isArray(data.languages) ? data.languages : [],
    p_social_links: data.socialLinks || {},
    p_display_order: Number(data.order || 0),
  };

  const row = await supabaseRequest('rpc/wh_upsert_team', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

  return mapTeamRow(row);
}

async function deleteTeamInSupabase(id) {
  await supabaseRequest('rpc/wh_delete_team', {
    method: 'POST',
    body: JSON.stringify({ p_secret: RPC_SECRET, p_id: id }),
  });
  return true;
}

module.exports = {
  fetchDesignsFromSupabase,
  fetchDesignByIdFromSupabase,
  upsertDesignInSupabase,
  deleteDesignInSupabase,
  fetchTeamFromSupabase,
  fetchTeamMemberByIdFromSupabase,
  upsertTeamInSupabase,
  deleteTeamInSupabase,
};
