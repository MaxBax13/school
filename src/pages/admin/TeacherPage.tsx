import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Upload, Save } from 'lucide-react';

interface TeacherPhoto {
  id: string;
  image_url: string;
  experience_text: string;
}

export function TeacherPage() {
  const [photo, setPhoto] = useState<TeacherPhoto | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [experienceText, setExperienceText] = useState('10+ лет опыта');

  useEffect(() => {
    loadTeacherPhoto();
  }, []);

  async function loadTeacherPhoto() {
    try {
      const { data, error } = await supabase
        .from('teacher_photo')
        .select('*')
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setPhoto(data);
        setImageUrl(data.image_url);
        setExperienceText(data.experience_text);
      }
    } catch (error) {
      console.error('Error loading teacher photo:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Пожалуйста, выберите изображение');
      return;
    }

    setUploading(true);

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `teacher-${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(fileName, file, { upsert: true });

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(fileName);

      setImageUrl(publicUrl);
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Ошибка при загрузке файла');
    } finally {
      setUploading(false);
    }
  }

  async function handleSave() {
    if (!imageUrl) {
      alert('Пожалуйста, загрузите изображение');
      return;
    }

    setLoading(true);

    try {
      if (photo) {
        const { error } = await supabase
          .from('teacher_photo')
          .update({
            image_url: imageUrl,
            experience_text: experienceText,
            updated_at: new Date().toISOString()
          })
          .eq('id', photo.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('teacher_photo')
          .insert([{
            image_url: imageUrl,
            experience_text: experienceText
          }]);

        if (error) throw error;
      }

      alert('Данные успешно сохранены');
      loadTeacherPhoto();
    } catch (error) {
      console.error('Error saving teacher photo:', error);
      alert('Ошибка при сохранении');
    } finally {
      setLoading(false);
    }
  }

  if (loading && !photo) {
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
      <div className="max-w-2xl">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Фото преподавателя</h2>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Текущее фото
            </label>
            {imageUrl ? (
              <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-gray-200">
                <img
                  src={imageUrl}
                  alt="Преподаватель"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="w-64 h-64 rounded-full bg-gray-100 flex items-center justify-center border-4 border-gray-200">
                <p className="text-gray-400">Нет фото</p>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Загрузить новое фото
            </label>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg cursor-pointer transition-colors">
                <Upload className="w-5 h-5" />
                {uploading ? 'Загрузка...' : 'Выбрать файл'}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  disabled={uploading}
                  className="hidden"
                />
              </label>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Рекомендуется квадратное изображение
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Текст опыта (отображается под фото)
            </label>
            <input
              type="text"
              value={experienceText}
              onChange={(e) => setExperienceText(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Например: 10+ лет опыта"
            />
          </div>

          <button
            onClick={handleSave}
            disabled={loading || uploading}
            className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-5 h-5" />
            Сохранить
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}
