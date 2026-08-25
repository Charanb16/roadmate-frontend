import { useState, useEffect } from 'react';

export function useAssistanceProgression(status) {
  const steps = [
    { key: 'REQUESTED', label: 'Requested', desc: 'Assistance request logged' },
    { key: 'SEARCHING', label: 'Searching', desc: 'Scanning nearest specialists' },
    { key: 'PROVIDER_FOUND', label: 'Specialist Found', desc: 'Verified technician matched' },
    { key: 'ACCEPTED', label: 'Accepted', desc: 'Specialist accepted job' },
    { key: 'TRAVELLING', label: 'En Route', desc: 'Mobile unit travelling to you' },
    { key: 'ARRIVED', label: 'Arrived', desc: 'Specialist arrived on site' },
    { key: 'IN_SERVICE', label: 'In Service', desc: 'Repairs / Diagnostic in progress' },
    { key: 'COMPLETED', label: 'Completed', desc: 'Back on the road' }
  ];

  const currentIndex = steps.findIndex(s => s.key === status);

  return {
    steps,
    currentStepIndex: currentIndex >= 0 ? currentIndex : 0,
    isCompleted: status === 'COMPLETED',
    isCancelled: status === 'CANCELLED'
  };
}
