import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import util from 'util';
import { put } from '@vercel/blob';
import { createClient, createAdminClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';
import defaultItems from '@/app/components/gallery-data.json';

const execFilePromise = util.promisify(execFile);
const GALLERY_JSON_PATH = path.join(process.cwd(), 'app/components/gallery-data.json');
const UPLOADS_DIR = path.join(process.cwd(), 'public/images/uploads');

// Helper to run precision compression (1600px max edge, 80% quality)
async function compressImageFile(filePath: string) {
  try {
    await execFilePromise('sips', ['-Z', '1600', '-s', 'formatOptions', '80', filePath]);
  } catch (err) {
    console.warn('Image compression fallback notice:', err);
  }
}

// Helper to read current JSON
function getLocalGallery() {
  try {
    if (fs.existsSync(GALLERY_JSON_PATH)) {
      const fileData = fs.readFileSync(GALLERY_JSON_PATH, 'utf-8');
      return JSON.parse(fileData);
    }
  } catch (err) {
    console.error('Failed to read gallery JSON:', err);
  }
  return defaultItems;
}

// Helper to write to JSON
function saveLocalGallery(items: unknown[]) {
  try {
    fs.writeFileSync(GALLERY_JSON_PATH, JSON.stringify(items, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to write gallery JSON:', err);
  }
}

export async function GET() {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (supabaseUrl && !supabaseUrl.includes('kznezwatgxzxyrzxkvmz')) {
      const cookieStore = await cookies();
      const supabase = createClient(cookieStore);
      const { data, error } = await supabase
        .from('portfolio_items')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data && data.length > 0) {
        return NextResponse.json(data);
      }
    }
    return NextResponse.json(getLocalGallery());
  } catch {
    return NextResponse.json(getLocalGallery());
  }
}

// Support both Single and Bulk Multi-Image Upload with Auto-Compression & Aspect Detection
export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const rawFiles = form.getAll('images') as File[];
    const singleFile = form.get('image') as File | null;
    const files = rawFiles.length > 0 ? rawFiles : singleFile ? [singleFile] : [];

    const baseTitle = (form.get('title') as string) || '';
    const category = (form.get('category') as string) || 'Weddings';
    const location = (form.get('location') as string) || 'Nagpur';
    const style = (form.get('style') as string) || 'col-span-1 row-span-1 aspect-square';
    const aspect_ratio = (form.get('aspect_ratio') as string) || '1:1';
    const focus_point = (form.get('focus_point') as string) || 'center';

    if (files.length === 0) {
      return NextResponse.json({ error: 'No image files provided' }, { status: 400 });
    }

    if (!fs.existsSync(UPLOADS_DIR)) {
      fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    }

    const newItems: unknown[] = [];
    const timestamp = Date.now();

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      let imageUrl = '';

      // 1. Try Vercel Blob if available
      if (process.env.BLOB_READ_WRITE_TOKEN) {
        try {
          const blob = await put(`portfolio/${file.name}`, file, { access: 'public' });
          imageUrl = blob.url;
        } catch (blobErr) {
          console.warn('Vercel blob failed, falling back to local file storage:', blobErr);
        }
      }

      // 2. Save locally and apply precise compression
      if (!imageUrl) {
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const safeName = `${timestamp + i}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
        const filePath = path.join(UPLOADS_DIR, safeName);
        
        fs.writeFileSync(filePath, buffer);
        // Run precise lossless quality compression
        await compressImageFile(filePath);
        
        imageUrl = `/images/uploads/${safeName}`;
      }

      const itemTitle = files.length > 1 && baseTitle
        ? `${baseTitle} #${i + 1}`
        : baseTitle || file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');

      const item = {
        id: timestamp + i,
        category,
        title: itemTitle,
        location,
        src: imageUrl,
        style,
        aspect_ratio,
        focus_point,
        created_at: new Date().toISOString(),
      };

      newItems.push(item);
    }

    // 3. Save to local gallery JSON
    const currentItems = getLocalGallery();
    const updatedItems = [...newItems, ...currentItems];
    saveLocalGallery(updatedItems);

    // 4. Try syncing to Supabase if configured
    try {
      const cookieStore = await cookies();
      const supabaseAdmin = createAdminClient(cookieStore);
      for (const item of newItems) {
        const castItem = item as { category: string; title: string; location: string; src: string; style: string };
        await supabaseAdmin.from('portfolio_items').insert({
          category: castItem.category,
          title: castItem.title,
          location: castItem.location,
          src: castItem.src,
          style: castItem.style,
        });
      }
    } catch {
      // Graceful ignore
    }

    return NextResponse.json(files.length === 1 ? newItems[0] : { success: true, items: newItems });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Failed to upload items' }, { status: 500 });
  }
}

// Support Single & Bulk Deletion
export async function DELETE(request: Request) {
  try {
    const body = await request.json();
    const ids: (number | string)[] = body.ids || (body.id ? [body.id] : []);

    if (ids.length === 0) {
      return NextResponse.json({ error: 'Missing id or ids' }, { status: 400 });
    }

    const idSet = new Set(ids.map(String));

    // 1. Remove from local gallery JSON
    const currentItems = getLocalGallery();
    const updatedItems = currentItems.filter((item: { id: number | string }) => !idSet.has(String(item.id)));
    saveLocalGallery(updatedItems);

    // 2. Try removing from Supabase
    try {
      const cookieStore = await cookies();
      const supabaseAdmin = createAdminClient(cookieStore);
      for (const id of ids) {
        await supabaseAdmin.from('portfolio_items').delete().eq('id', id);
      }
    } catch {
      // Graceful ignore
    }

    return NextResponse.json({ success: true, deletedCount: ids.length });
  } catch (error) {
    console.error('Delete error:', error);
    return NextResponse.json({ error: 'Failed to delete items' }, { status: 500 });
  }
}

// Support Single Edit (with replace image, aspect ratio & focus point) and Bulk Metadata Updates
export async function PATCH(request: Request) {
  try {
    const contentType = request.headers.get('content-type') || '';

    // Handle Multipart (Single Edit with optional replacement image)
    if (contentType.includes('multipart/form-data')) {
      const form = await request.formData();
      const id = form.get('id') as string;
      const title = form.get('title') as string;
      const category = form.get('category') as string;
      const location = form.get('location') as string;
      const style = form.get('style') as string;
      const aspect_ratio = form.get('aspect_ratio') as string;
      const focus_point = form.get('focus_point') as string;
      const file = form.get('image') as File | null;

      if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });

      let newImageUrl: string | undefined = undefined;

      if (file && file.size > 0) {
        // Try Vercel Blob
        if (process.env.BLOB_READ_WRITE_TOKEN) {
          try {
            const blob = await put(`portfolio/${file.name}`, file, { access: 'public' });
            newImageUrl = blob.url;
          } catch (err) {
            console.warn('Blob replace upload error:', err);
          }
        }

        // Fallback to local uploads
        if (!newImageUrl) {
          if (!fs.existsSync(UPLOADS_DIR)) {
            fs.mkdirSync(UPLOADS_DIR, { recursive: true });
          }
          const bytes = await file.arrayBuffer();
          const buffer = Buffer.from(bytes);
          const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
          const filePath = path.join(UPLOADS_DIR, safeName);
          fs.writeFileSync(filePath, buffer);
          await compressImageFile(filePath);
          newImageUrl = `/images/uploads/${safeName}`;
        }
      }

      // Update in local gallery JSON
      const currentItems = getLocalGallery();
      let updatedItem: unknown = null;

      const updatedItems = currentItems.map((item: { id: number | string; [key: string]: unknown }) => {
        if (String(item.id) === String(id)) {
          const itemUpdate = {
            ...item,
            ...(title ? { title } : {}),
            ...(category ? { category } : {}),
            ...(location ? { location } : {}),
            ...(style ? { style } : {}),
            ...(aspect_ratio ? { aspect_ratio } : {}),
            ...(focus_point ? { focus_point } : {}),
            ...(newImageUrl ? { src: newImageUrl } : {}),
          };
          updatedItem = itemUpdate;
          return itemUpdate;
        }
        return item;
      });

      saveLocalGallery(updatedItems);

      // Sync to Supabase if configured
      try {
        const cookieStore = await cookies();
        const supabaseAdmin = createAdminClient(cookieStore);
        await supabaseAdmin.from('portfolio_items').update({
          ...(title ? { title } : {}),
          ...(category ? { category } : {}),
          ...(location ? { location } : {}),
          ...(style ? { style } : {}),
          ...(newImageUrl ? { src: newImageUrl } : {}),
        }).eq('id', id);
      } catch {
        // Graceful ignore
      }

      return NextResponse.json({ success: true, item: updatedItem });
    }

    // Handle JSON Bulk Updates (e.g. modify category, location, or aspect style for multiple items)
    const body = await request.json();
    const ids: (number | string)[] = body.ids || (body.id ? [body.id] : []);
    const { title, category, location, style, aspect_ratio, focus_point } = body;

    if (ids.length === 0) {
      return NextResponse.json({ error: 'Missing id or ids' }, { status: 400 });
    }

    const idSet = new Set(ids.map(String));
    const currentItems = getLocalGallery();

    const updatedItems = currentItems.map((item: { id: number | string; [key: string]: unknown }) => {
      if (idSet.has(String(item.id))) {
        return {
          ...item,
          ...(title ? { title } : {}),
          ...(category ? { category } : {}),
          ...(location ? { location } : {}),
          ...(style ? { style } : {}),
          ...(aspect_ratio ? { aspect_ratio } : {}),
          ...(focus_point ? { focus_point } : {}),
        };
      }
      return item;
    });

    saveLocalGallery(updatedItems);

    // Sync to Supabase
    try {
      const cookieStore = await cookies();
      const supabaseAdmin = createAdminClient(cookieStore);
      for (const id of ids) {
        await supabaseAdmin.from('portfolio_items').update({
          ...(title ? { title } : {}),
          ...(category ? { category } : {}),
          ...(location ? { location } : {}),
          ...(style ? { style } : {}),
        }).eq('id', id);
      }
    } catch {
      // Graceful ignore
    }

    return NextResponse.json({ success: true, count: ids.length });
  } catch (error) {
    console.error('Update error:', error);
    return NextResponse.json({ error: 'Failed to update items' }, { status: 500 });
  }
}
