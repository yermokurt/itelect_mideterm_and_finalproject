import React, { useState } from 'react';
import Panel from '../components/Panel';
import RpgButton from '../components/RpgButton';
import ModalDialog from '../components/ModalDialog';
import ImagePicker from '../components/ImagePicker';
import { CATEGORIES } from '../mock/mockData';
import { useNavigate } from 'react-router-dom';

const SubmitPost = ({ setPosts, mode }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    author: '',
    topic: '',
    content: '',
    isAnonymous: false,
    tags: '',
    imageDataUrl: null
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.topic) newErrors.topic = "TOPIC REQUIRED";
    if (!formData.content) newErrors.content = "CONTENT REQUIRED";
    if (formData.content.length > 280) newErrors.content = "MAX 280 CHARACTERS";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const isAdminPost = mode === 'Admin';
      
      const newPost = {
        id: Date.now(),
        // Rule: if mode is Admin, name is "PostPal Admin", else handle anon/input
        author: isAdminPost 
          ? "PostPal Admin" 
          : (formData.isAnonymous ? "Anonymous" : (formData.author || "Guest")),
        content: formData.content,
        topic: formData.topic,
        isAnonymous: isAdminPost ? false : formData.isAnonymous,
        isAdmin: isAdminPost,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        likes: 0,
        status: isAdminPost ? "APPROVED" : "PENDING",
        imageDataUrl: formData.imageDataUrl,
        createdAt: new Date().toISOString()
      };

      console.log("POST SUBMITTED:", newPost);
      setPosts(prev => [...prev, newPost]);
      setIsModalOpen(true);
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    navigate('/');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 pb-12">
      <Panel title={mode === 'Admin' ? "ADMIN BROADCAST" : "NEW BULLETIN"}>
        <form onSubmit={handleSubmit} className="space-y-6">
          {mode !== 'Admin' && !formData.isAnonymous && (
            <div className="animate-in fade-in duration-300">
              <label className="block text-[10px] mb-2 uppercase text-emerald-500 font-bold">YOUR NAME</label>
              <input 
                type="text"
                className="rpg-input"
                placeholder="ENTER NAME..."
                value={formData.author}
                onChange={(e) => setFormData({...formData, author: e.target.value})}
              />
            </div>
          )}

          <div>
            <label className="block text-[10px] mb-2 uppercase text-emerald-500 font-bold">SELECT CATEGORY *</label>
            <select 
              className={`rpg-select ${errors.topic ? 'border-red-600' : ''}`}
              value={formData.topic}
              onChange={(e) => setFormData({...formData, topic: e.target.value})}
            >
              <option value="">-- CHOOSE A CATEGORY --</option>
              {CATEGORIES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            {errors.topic && <p className="text-[8px] text-red-500 mt-1">{errors.topic}</p>}
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="block text-[10px] uppercase text-emerald-500 font-bold">CONTENT *</label>
              <span className={`text-[8px] ${formData.content.length > 280 ? 'text-red-500' : 'text-emerald-500 opacity-70'}`}>
                {formData.content.length}/280
              </span>
            </div>
            <textarea 
              className={`rpg-input h-32 resize-none ${errors.content ? 'border-red-600' : ''}`}
              placeholder={mode === 'Admin' ? "ISSUE A COMMUNIQUE..." : "WHAT'S ON YOUR MIND, TRAVELER?"}
              value={formData.content}
              onChange={(e) => setFormData({...formData, content: e.target.value})}
            ></textarea>
            {errors.content && <p className="text-[8px] text-red-500 mt-1">{errors.content}</p>}
          </div>

          <ImagePicker 
            existingImage={formData.imageDataUrl}
            onImageSelected={(url) => setFormData({...formData, imageDataUrl: url})}
            onImageRemoved={() => setFormData({...formData, imageDataUrl: null})}
          />

          {mode !== 'Admin' && (
            <div className="flex items-center gap-4 p-4 bg-black/20 border-2 border-emerald-900">
              <input 
                type="checkbox" 
                id="anonymous"
                className="w-4 h-4 bg-emerald-950 border-2 border-black accent-emerald-500 cursor-pointer"
                checked={formData.isAnonymous}
                onChange={(e) => setFormData({...formData, isAnonymous: e.target.checked})}
              />
              <label htmlFor="anonymous" className="text-[10px] uppercase cursor-pointer select-none">
                POST ANONYMOUSLY? (HIDE AUTHOR)
              </label>
            </div>
          )}

          <div>
            <label className="block text-[10px] mb-2 uppercase text-emerald-500 font-bold">TAGS (COMMA SEPARATED)</label>
            <input 
              type="text"
              className="rpg-input"
              placeholder="QUEST, LOOT, DANGER"
              value={formData.tags}
              onChange={(e) => setFormData({...formData, tags: e.target.value})}
            />
          </div>

          <RpgButton 
            type="submit" 
            className={`w-full py-4 text-sm ${mode === 'Admin' ? 'bg-blue-800 hover:bg-blue-700' : 'bg-emerald-600'}`}
          >
            {mode === 'Admin' ? 'BROADCAST TO REALM' : 'SEND TO THE WALL'}
          </RpgButton>
        </form>
      </Panel>

      <ModalDialog 
        isOpen={isModalOpen}
        title={mode === 'Admin' ? "BROADCAST SUCCESS" : "SUCCESS"}
        message={mode === 'Admin' 
          ? "YOUR COMMUNIQUE HAS BEEN BROADCASTED ACROSS THE EMERALD REALM AUTOMATICALLY." 
          : "YOUR POST HAS BEEN SUBMITTED FOR REVIEW. THE GUILD LEADERS WILL INSPECT IT SHORTLY."
        }
        onClose={handleModalClose}
        confirmText="CONTINUE"
      />
    </div>
  );
};

export default SubmitPost;
