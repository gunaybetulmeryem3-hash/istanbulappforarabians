import React, { useState } from 'react';
import { X, MapPin, Sparkles, Image, Tag, PlusCircle, AlertCircle } from 'lucide-react';
import { DISTRICTS, CATEGORIES } from '../data/mockData';

const PRESET_IMAGES = [
  { label: 'مقهى / إطلالة بوسفور', url: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=1200&q=80' },
  { label: 'مكان تاريخي / جامع', url: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80' },
  { label: 'مطعم / كباب', url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80' },
  { label: 'طبيعة / حديقة', url: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=1200&q=80' },
  { label: 'مواصلات / مترو', url: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80' }
];

export default function NewPostModal({ isOpen, onClose, onSubmitPost }) {
  if (!isOpen) return null;

  const [titleAr, setTitleAr] = useState('');
  const [district, setDistrict] = useState('fatih');
  const [category, setCategory] = useState('cafes');
  const [descriptionAr, setDescriptionAr] = useState('');
  const [addressAr, setAddressAr] = useState('');
  const [imageUrl, setImageUrl] = useState(PRESET_IMAGES[0].url);
  const [tagsInput, setTagsInput] = useState('إسطنبول, تجربة_ناجحة');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!titleAr.trim() || !descriptionAr.trim()) return;

    const tagsAr = tagsInput
      .split(',')
      .map(t => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    const newPostData = {
      titleAr: titleAr.trim(),
      titleTr: titleAr.trim(),
      district,
      category,
      type: category === 'expat_tips' || category === 'transport' ? 'tip' : 'place',
      imageUrl,
      descriptionAr: descriptionAr.trim(),
      descriptionTr: descriptionAr.trim(),
      addressAr: addressAr.trim(),
      tagsAr,
      rating: 5.0
    };

    onSubmitPost(newPostData);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        
        {/* Modal Header */}
        <div style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(16,185,129,0.2)', color: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <PlusCircle size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>شارك مكاناً أو نصيحة نافعة</h3>
              <span style={{ fontSize: '0.78rem', color: 'var(--gold)', fontWeight: 700 }}>سوف تحصل فوراً على +50 XP لترقية مستواك 🚀</span>
            </div>
          </div>

          <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.06)', border: 'none', color: 'var(--text-muted)', width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={18} />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Title Input */}
          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--text-main)' }}>
              عنوان المشاركة / المكان *
            </label>
            <input 
              type="text" 
              className="form-input"
              placeholder="مثال: مقهى سري بإطلالة ساحرة على البوسفور في أسكودار" 
              value={titleAr}
              onChange={(e) => setTitleAr(e.target.value)}
              required
            />
          </div>

          {/* District & Category Row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--text-main)' }}>
                المنطقة / الحي *
              </label>
              <select className="form-select" value={district} onChange={(e) => setDistrict(e.target.value)}>
                {DISTRICTS.filter(d => d.id !== 'all').map(d => (
                  <option key={d.id} value={d.id}>{d.icon} {d.nameAr}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--text-main)' }}>
                التصنيف *
              </label>
              <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                {CATEGORIES.filter(c => c.id !== 'all').map(c => (
                  <option key={c.id} value={c.id}>{c.icon} {c.nameAr}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Preset Image Picker */}
          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--text-main)' }}>
              صورة المعاينة للمكان
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '0.5rem', marginBottom: '0.5rem' }}>
              {PRESET_IMAGES.map((img, idx) => (
                <div 
                  key={idx}
                  onClick={() => setImageUrl(img.url)}
                  style={{
                    height: '60px',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    border: imageUrl === img.url ? '2px solid var(--primary-light)' : '1px solid rgba(255,255,255,0.1)',
                    position: 'relative'
                  }}
                >
                  <img src={img.url} alt={img.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', color: 'white', textAlign: 'center', padding: '2px', fontWeight: 700 }}>
                    {img.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Description Textarea */}
          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--text-main)' }}>
              التفاصيل والنصائح المفيدة *
            </label>
            <textarea 
              className="form-textarea" 
              rows={4}
              placeholder="اكتب تجربتك بالتفصيل: الأسعار، كيفية الوصول، الأوقات المناسبة، نصائح للمغتربين..."
              value={descriptionAr}
              onChange={(e) => setDescriptionAr(e.target.value)}
              required
            />
          </div>

          {/* Address & Tags Row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--text-main)' }}>
                العنوان أو أقرب محطة مترو
              </label>
              <input 
                type="text" 
                className="form-input"
                placeholder="مثال: بالقرب من محطة الفاتح M2" 
                value={addressAr}
                onChange={(e) => setAddressAr(e.target.value)}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--text-main)' }}>
                وسوم (مفصولة بفاصلة)
              </label>
              <input 
                type="text" 
                className="form-input"
                placeholder="هدوء, هادئ, إقامة, عوائل" 
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
              />
            </div>
          </div>

          {/* Submit Actions */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
            <button type="button" className="btn-secondary" onClick={onClose}>
              إلغاء
            </button>
            <button type="submit" className="btn-primary" style={{ padding: '0.75rem 1.6rem' }}>
              <Sparkles size={18} />
              <span>نشر والحصول على +50 XP</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
