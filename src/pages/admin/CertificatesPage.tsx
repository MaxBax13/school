import { useEffect, useState } from 'react';
import { Plus, Trash2, Upload } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { AdminLayout } from '../../components/admin/AdminLayout';

interface CertificateImage {
  id: string;
  image_url: string;
  display_order: number;
  created_at: string;
}

export function CertificatesPage() {
  const [images, setImages] = useState<CertificateImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadImages();
  }, []);

  async function loadImages() {
    try {
      const { data, error } = await supabase
        .from('certificate_images')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setImages(data || []);
    } catch (error) {
      console.error('Error loading images:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);

    try {
      for (const file of Array.from(files)) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('certificates')
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from('certificates')
          .getPublicUrl(filePath);

        const { error: insertError } = await supabase
          .from('certificate_images')
          .insert([
            {
              image_url: publicUrl,
              display_order: images.length,
            },
          ]);

        if (insertError) throw insertError;
      }

      loadImages();
      e.target.value = '';
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Ошибка при загрузке изображения');
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(id: string, imageUrl: string) {
    if (!confirm('Вы уверены, что хотите удалить это изображение?')) return;

    try {
      const filePath = imageUrl.split('/').pop();
      if (filePath) {
        await supabase.storage.from('certificates').remove([filePath]);
      }

      const { error } = await supabase
        .from('certificate_images')
        .delete()
        .eq('id', id);

      if (error) throw error;
      loadImages();
    } catch (error) {
      console.error('Error deleting image:', error);
      alert('Ошибка при удалении изображения');
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Дипломы и сертификаты</h2>
        <label className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors cursor-pointer">
          <Upload className="w-5 h-5" />
          {uploading ? 'Загрузка...' : 'Загрузить фото'}
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleUpload}
            className="hidden"
            disabled={uploading}
          />
        </label>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((image) => (
          <div
            key={image.id}
            className="relative aspect-square rounded-lg overflow-hidden bg-gray-100 group"
          >
            <img
              src={image.image_url}
              alt="Certificate"
              className="w-full h-full object-cover"
            />
            <button
              onClick={() => handleDelete(image.id, image.image_url)}
              className="absolute top-2 right-2 p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {images.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">Нет изображений дипломов</p>
          <label className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors cursor-pointer">
            <Plus className="w-5 h-5" />
            Добавить первое фото
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleUpload}
              className="hidden"
              disabled={uploading}
            />
          </label>
        </div>
      )}
    </AdminLayout>
  );
}
