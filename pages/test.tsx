import { supabase } from '../lib/supabase';
import { useEffect } from 'react';

export default function Test() {
  useEffect(() => {
    supabase
      .from('products') // استبدل products بأي جدول لديك في Supabase
      .select('*')
      .then(({ data, error }) => {
        if (error) console.error('Error:', error);
        else console.log('Data:', data);
      });
  }, []);

  return (
    <div className="p-4">
      <h1>اختبار اتصال Supabase</h1>
      <p>افتح أدوات المطورين (F12) → Console لرؤية النتائج</p>
    </div>
  );
}