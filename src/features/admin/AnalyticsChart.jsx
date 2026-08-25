import React from 'react';
import { Card } from '../../components/common/Card';
import { BarChart3, PieChart, TrendingUp } from 'lucide-react';

export function AnalyticsChart({ data }) {
  if (!data) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Weekly Dispatch Trends */}
      <Card variant="default" className="p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-safety-400" />
            <h4 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Weekly Breakdown Volume</h4>
          </div>
          <span className="text-xs text-slate-400">Total 464 Requests</span>
        </div>

        <div className="space-y-3 pt-2">
          {data.requests_trend?.map((item) => (
            <div key={item.day} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-slate-300">{item.day}</span>
                <span className="text-slate-400 font-mono">{item.completed}/{item.count} completed</span>
              </div>
              <div className="w-full bg-road-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
                <div
                  className="bg-gradient-to-r from-safety-500 to-amber-400 h-full rounded-full"
                  style={{ width: `${(item.count / 100) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Breakdown Problem Categories */}
      <Card variant="default" className="p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PieChart className="w-4 h-4 text-cyan-400" />
            <h4 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Assistance Request Categories</h4>
          </div>
          <span className="text-xs text-slate-400">Distribution %</span>
        </div>

        <div className="space-y-3 pt-2">
          {data.breakdown_by_category?.map((item) => (
            <div key={item.name} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-300">{item.name}</span>
                <span className="text-safety-400 font-bold">{item.value}%</span>
              </div>
              <div className="w-full bg-road-950 rounded-full h-2 overflow-hidden border border-slate-800">
                <div
                  className="bg-cyan-500 h-full rounded-full"
                  style={{ width: `${item.value * 2}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
