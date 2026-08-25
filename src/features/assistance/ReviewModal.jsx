import React, { useState } from 'react';
import { Modal } from '../../components/common/Modal';
import { Rating } from '../../components/common/Rating';
import { Textarea } from '../../components/common/Textarea';
import { Button } from '../../components/common/Button';
import { Star, CheckCircle2 } from 'lucide-react';

const FEEDBACK_TAGS = [
  'Fast Arrival',
  'Professional',
  'Helpful',
  'Friendly',
  'Good Communication',
  'Accurate Diagnostics',
  'Clean Tools',
  'Fair Callout Rate'
];

export function ReviewModal({ isOpen, onClose, onSubmit, requestNumber, providerName, isLoading }) {
  const [rating, setRating] = useState(5);
  const [selectedTags, setSelectedTags] = useState(['Fast Arrival', 'Professional']);
  const [comment, setComment] = useState('');

  const toggleTag = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      rating,
      tags: selectedTags,
      comment
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Rate Your Roadside Assistance">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="text-center space-y-2">
          <h4 className="text-base font-bold text-slate-100">How was your service with {providerName || 'your specialist'}?</h4>
          <p className="text-xs text-slate-400">Request {requestNumber}</p>
          <div className="flex justify-center py-2">
            <Rating value={rating} onChange={setRating} size="lg" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wide">
            What went well? (Select feedback tags)
          </label>
          <div className="flex flex-wrap gap-2">
            {FEEDBACK_TAGS.map((tag) => {
              const isSelected = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    isSelected
                      ? 'bg-safety-500 text-road-950 shadow-glow-amber'
                      : 'bg-road-800 text-slate-300 hover:bg-road-700'
                  }`}
                >
                  {tag} {isSelected && '✓'}
                </button>
              );
            })}
          </div>
        </div>

        <Textarea
          label="Leave a review comment"
          rows={3}
          placeholder="e.g. Arrived on the highway in 15 minutes, polite and fixed my battery immediately..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <Button variant="secondary" onClick={onClose} disabled={isLoading}>
            Skip for Now
          </Button>
          <Button type="submit" variant="primary" isLoading={isLoading}>
            Submit Review
          </Button>
        </div>
      </form>
    </Modal>
  );
}
