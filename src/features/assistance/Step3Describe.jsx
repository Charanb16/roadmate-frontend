import React from 'react';
import { Textarea } from '../../components/common/Textarea';
import { Button } from '../../components/common/Button';
import { Alert } from '../../components/common/Alert';
import { ArrowRight, ArrowLeft, ShieldAlert } from 'lucide-react';

export function Step3Describe({ problemData, description, onDescriptionChange, onNext, onBack }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-100 mb-1">Step 3: Tell us what happened</h2>
        <p className="text-xs text-slate-400">Provide any specific symptoms or sounds to help the responding specialist pack the right tools.</p>
      </div>

      {problemData?.safetyTips && (
        <Alert variant="warning" title="Immediate Roadside Safety Guideline">
          {problemData.safetyTips}
        </Alert>
      )}

      <div className="bg-road-900/80 p-5 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between text-xs pb-3 border-b border-slate-800">
          <span className="text-slate-400">Selected Category:</span>
          <span className="font-bold text-safety-400">{problemData?.title}</span>
        </div>

        <Textarea
          label="Detailed Problem Symptoms"
          rows={4}
          required
          placeholder="e.g. Engine shut off while driving at 60 km/h, smoke from front grill, battery warning light came on..."
          value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
          helperText="Include any error codes, warning lights, or smells noticed."
        />

        {problemData?.symptoms && (
          <div>
            <p className="text-xs font-semibold text-slate-300 mb-2">Common Symptoms for {problemData.category}:</p>
            <div className="flex flex-wrap gap-2">
              {problemData.symptoms.map((symptom, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => onDescriptionChange((description ? description + ', ' : '') + symptom)}
                  className="px-2.5 py-1 rounded-lg bg-road-800 hover:bg-road-700 border border-slate-700 text-slate-300 text-xs transition-colors"
                >
                  + {symptom}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <Button variant="secondary" onClick={onBack} leftIcon={<ArrowLeft className="w-4 h-4" />}>
          Back
        </Button>
        <Button
          variant="primary"
          size="lg"
          disabled={!description.trim()}
          onClick={onNext}
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          Continue: Confirm Location
        </Button>
      </div>
    </div>
  );
}
